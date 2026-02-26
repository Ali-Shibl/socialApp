
  import {Card, CardHeader, CardBody, CardFooter, Divider, Link, Image} from "@heroui/react";
import { tokenContext } from "../../Context/TokenContext";
import { useContext, useRef, useState } from "react";
import {Input} from "@heroui/react";
import { FaCloudUploadAlt } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";

export default function CreatePost() {

  const { userData } = useContext(tokenContext);

  let inputFile= useRef()
 const [selectedImage, setselectedImage] = useState(null)
 const [viewSrc, setviewSrc] = useState(null)


function FormSubmit(data) {
  const form = new FormData();
  form.append('body',data.body)
  if (selectedImage) {
      form.append('image',selectedImage)
  }
  mutate(form)
}

async function sendData(formatData) {
  
let {data}= await axios.post(`https://route-posts.routemisr.com/posts`,formatData,{
    headers:{
          Authorization:`Bearer ${localStorage.getItem('token')}`
        }
  })

  return data
}
let queryClient=useQueryClient()
let {mutate , isPending}= useMutation({
  mutationFn:sendData ,
  onSuccess:(data)=>{ 
    queryClient.invalidateQueries({
    queryKey:['homePosts']
  })
    queryClient.invalidateQueries({
    queryKey:['myPost']
  })
  toast.success(data.message)
  reset()
  setselectedImage(null)
  setviewSrc(null)
 
  },
  onError:(err)=>{
   console.log(err)
  }
})

function getImageFile(e) {
  setviewSrc(URL.createObjectURL(e.target.files[0]))
  setselectedImage(e.target.files[0])
  
}

const {register , handleSubmit , reset}=useForm({
  defaultValues:{
    body:''
  }
})



  return (
    <Card className="w-full mb-2.5">
      <CardHeader className="flex gap-3">
        <Image
          alt="heroui logo"
          height={40}
          radius="sm"
          src={userData?.photo}
          width={40}
        />
        <div className="flex flex-col">
          <p className="text-md">{userData?.name}</p>
        </div>
      </CardHeader>
      <Divider />
      <form  onSubmit={handleSubmit(FormSubmit)}>
              <CardBody>
         <Input
         placeholder="what is in your mind.."
      type="text"
      variant="bordered"
      {...register("body")}
    />
      </CardBody>
      <Divider />
      <CardFooter className="flex justify-between ">
<div>
{viewSrc &&  <img src={viewSrc} alt="imgcreatePost"  className='w-30 h-20 p-1  border-1.5 rounded-2xl' />} 
</div>
<div className="flex items-center gap-1">
          <input type="file" ref={inputFile} onChange={getImageFile}  hidden />
<FaCloudUploadAlt  size={40} className="text-cyan-900 cursor-pointer" onClick={()=>inputFile.current.click()}/>

        <button className="bg-cyan-900 px-5 py-2 text-teal-50 rounded-3xl cursor-pointer"  disabled={isPending} type="submit">
           {isPending ? "creating..." : "create post"}
        </button>

</div>

      </CardFooter>

      </form>

    </Card>
  );
}


