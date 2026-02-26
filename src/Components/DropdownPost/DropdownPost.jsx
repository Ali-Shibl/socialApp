import { useContext, useRef, useState } from "react";
import { tokenContext } from "../../Context/TokenContext";
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem,  Button,
    Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Input,
} from "@heroui/react";
import { BsThreeDots } from "react-icons/bs";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { FaImages } from "react-icons/fa";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

export default function DropdownPost({isDetails, post}) {
  const {isOpen, onOpen, onOpenChange ,onClose } = useDisclosure();

  const { userData } = useContext(tokenContext);

async function deletePost() {
  let {data}= await axios.delete(`https://route-posts.routemisr.com/posts/${post._id}`,{
    headers:{
          Authorization:`Bearer ${localStorage.getItem('token')}`
        }
  })

  return data
  
}

async function handleDeletePost() {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "This post will be permanently deleted!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
  });

  if (result.isConfirmed) {
    mutate();
  }
}
let queryClient=useQueryClient()
let navigate=useNavigate()
let {mutate,isPending}= useMutation({
  mutationFn:deletePost ,
  onSuccess:(data)=>{ 

    queryClient.invalidateQueries({
    queryKey:['homePosts']
  })
    queryClient.invalidateQueries({
    queryKey:['detailsPost']
  })
    queryClient.invalidateQueries({
    queryKey:['myPost']
  })
  toast.success(data.message)
  navigate('/')

 
  },
  onError:(err)=>{
   console.log(err)
  }
})

function isEditPost(oldValue) {
   setValue('content',oldValue)
}

let {register ,handleSubmit , reset , setValue}=useForm({
  defaultValues:{
    content:''
  }
})
 let inputFile= useRef()
 const [selectedImage, setselectedImage] = useState(null)


async function submitUpdate(updateData) {
  try {
    
 
  const form = new FormData();
  form.append('body', updateData.content);
  if (selectedImage) {
        form.append('image',selectedImage)

  }


  let { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${post._id}`,
    form,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    }
  );

  queryClient.invalidateQueries({ queryKey: ['homePosts'] });
  queryClient.invalidateQueries({ queryKey: ['detailsPost'] });
  queryClient.invalidateQueries({ queryKey: ['myPost'] });

  toast.success(data.message);
  reset();

} catch (error) {
    console.log(error)

  }finally{
          onClose(); 

  }
}

function getImageFile(e) {
  console.log(e.target.files[0])
  setselectedImage(e.target.files[0])
  
}
  return (
    <>

      <Dropdown placement="bottom-end" >
      <DropdownTrigger>
        <Button variant="bordered"       className="min-w-0 w-8 h-8 p-0"
>
            <BsThreeDots />
</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="post Actions">
       {!isDetails &&
        <DropdownItem key="show" >
            <Link to={`/postDetails/${post._id}`} className="w-full block">
            show Post</Link>
       </DropdownItem>}
       {userData?._id == post.user?._id ?
       <>
       
<DropdownItem key="edit" onPress={onOpen} onClick={()=>isEditPost(post.body)}>
  Edit Post
</DropdownItem>

        <DropdownItem key="delete" className="text-danger" color="danger" disabled={isPending}  onClick={handleDeletePost}>
            {isPending ? "Deleting..." : "Delete Post"}

        </DropdownItem></>
       :""}
 
      </DropdownMenu>


      
    </Dropdown>

            <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">update post</ModalHeader>
              <form onSubmit={handleSubmit(submitUpdate)}>
              <ModalBody>

                <Input type="text" placeholder="edit" {...register("content")}  endContent={<FaImages onClick={()=>inputFile.current.click()}  size={20}/>}/>
                        <input type="file" hidden ref={inputFile} onChange={getImageFile} />

              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button color="warning" type="submit">
                  update
                </Button>
              </ModalFooter>
              </form>
            </>
          )}
        </ModalContent>
      </Modal>


    
    </>
  )
}
