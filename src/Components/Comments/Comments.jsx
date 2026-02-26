import postHook from '../../CustomHook/postHook'
import Loading from '../Loading/Loading';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";
import { useContext, useState } from "react";
import { tokenContext } from "../../Context/TokenContext";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { Button, Input } from '@heroui/react';
import { IoCloseCircleOutline } from 'react-icons/io5';
import { useForm } from 'react-hook-form';
import {  formatDistanceToNow } from 'date-fns'
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);


export default function Comments({idPost}) {

   let {data , isLoading } =postHook(['commentsPost' , idPost] , `posts/${idPost}/comments?page=1&limit=10` , Boolean(idPost))
  const { userData } = useContext(tokenContext);

  const [isEdit, setisEdit] = useState(false)
  const [Comment, setComment] = useState()



async function DeletecommentPost(commentId) {
  let {data}= await axios.delete(`https://route-posts.routemisr.com/posts/${idPost}/comments/${commentId}`,{
    headers:{
          Authorization:`Bearer ${localStorage.getItem('token')}`
        }
  })

  return data
  
}

let queryClient=useQueryClient()

let {mutate , isPending}= useMutation({
  mutationFn:DeletecommentPost ,
  
  onSuccess:(data)=>{ 

    queryClient.invalidateQueries({
      queryKey: ['commentsPost', idPost]

  })
  
  toast.success(data.message)

 
  },
  onError:(err)=>{
   console.log(err)
  }
})

async function handleDelete(commentId) {
  const result = await MySwal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
  });

  if (result.isConfirmed) {
    mutate(commentId);
  }
}


let {register ,handleSubmit , reset , setValue}=useForm({
  defaultValues:{
    content:''
  }
})

async function updateComment(dataSend) {
  console.log(dataSend)


  let {data}= await axios.put(`https://route-posts.routemisr.com/posts/${idPost}/comments/${Comment}`,dataSend,{
    headers:{
          Authorization:`Bearer ${localStorage.getItem('token')}`
        }
  })

  console.log(data)

    queryClient.invalidateQueries({
      queryKey: ['commentsPost', idPost]

  })
  if (data.message == "comment updated successfully") {
     toast.success(data.message)
  reset()
  setisEdit(false)
  setComment(null)
  }
 
  
}

function handelUpdate(content,commentId) {
  setisEdit(true)
  setComment(commentId)
  setValue('content',content)
}


  return (
   <>
   
         <div className="w-full">

    <>

  {isLoading ? <Loading/> :
  
             
    data.data?.comments?.length > 0 ? (
  data.data.comments.map((comment) => (
    <div className="media flex gap-3.5 pb-4 " key={comment?._id}>
      
      {comment.commentCreator?.photo?.includes("undefined") ? (
        <IoPersonCircleSharp className="w-12 h-12 text-gray-400" />
      ) : (
        <img
          className="rounded-full max-w-none w-12 h-12"
          src={comment?.commentCreator?.photo}
          alt={comment?.commentCreator.name}
        />
      )}

      <div className="media-body w-full ">
        <div className="flex justify-between items-center">
          <div>
                      <a className="inline-block text-base font-bold mr-2" href="#">
            {comment.commentCreator.name}
          </a>
          <span className="text-slate-500 dark:text-slate-300">
            {formatDistanceToNow(comment.createdAt)}
          </span>      

</div>
            
     


          
          
                 {comment.commentCreator._id == userData._id && 
                 <>
                 <div className="flex items-center gap-2">
                 
                <MdDelete size={25}   className={`text-red-600 cursor-pointer ${isPending ? "opacity-50 pointer-events-none" : ""}`}
   onClick={() => handleDelete(comment._id)}/>
 <FaEdit size={25} className="text-amber-300 cursor-pointer"  onClick={()=>handelUpdate(comment.content , comment?._id)} />
   </div>

                </> }



        </div>
           <div  className="flex w-full flex-wrap md:flex-nowrap my-2 md:mb-0 gap-4 ">
          {isEdit && Comment == comment?._id ?
                   <>
                   {/* update */}
                 <form onSubmit={handleSubmit(updateComment)}>
                    <Input {...register('content')}  endContent={<Button type='submit' className='bg-amber-400'>updata</Button>} label="Edit"  placeholder="Comment .." size={'lg'} className='w-full block' type="text" />
                  </form>  
                <IoCloseCircleOutline size={25} className='text-red-700 cursor-pointer' onClick={()=>setisEdit(false)} />

             </> 
          : 
         <>
         <p className='text-wrap break-words w-90'>{comment.content}</p>
         <div>
          {comment?.image?<img src={comment.image} alt="imgpost"  className='h-25'/>:''} 
         </div>
         </>
         }    
        </div>
       </div>
    </div>
  ))
) : (
'')}

               
              
 
            </>


      </div>
   
   </>
  )
}
