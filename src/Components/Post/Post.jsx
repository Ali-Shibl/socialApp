import {  Button, Input} from "@heroui/react";
import { IoPersonCircleSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import Comments from "../Comments/Comments";
import { BsHearts, BsSendFill } from "react-icons/bs";
import { useForm } from "react-hook-form";
import { FaComments, FaHeart, FaImages, FaShareSquare } from "react-icons/fa";
import {  useRef } from "react";
import { useState } from "react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import  DropdownPost  from "../DropdownPost/DropdownPost";
import { formatDistanceToNow} from 'date-fns'


export default function Post({post , isDetails}) {

  let {_id,user,body,image,topComment ,likesCount ,sharesCount ,isShare , commentsCount,createdAt}=post




 let inputFile= useRef()
 const [selectedImage, setselectedImage] = useState(null)


function createComment(data) {
  const form = new FormData();
  form.append('content',data.content)
  if (selectedImage) {
        form.append('image',selectedImage)
  }
  mutate(form)
}

async function sendData(formatData) {
  
let {data}= await axios.post(`https://route-posts.routemisr.com/posts/${_id}/comments`,formatData,{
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
    queryKey:['commentsPost']
  })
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
  reset()
  setselectedImage(null)
 
  },
  onError:(err)=>{
   console.log(err)
  }
})

function getImageFile(e) {
  console.log(e.target.files[0])
  setselectedImage(e.target.files[0])
  
}

const {register , handleSubmit , reset}=useForm({
  defaultValues:{
    content:''
  }
})



  return (
    <>
  <article className="mb-4 shadow  shadow-gray-400  p-5 break-inside  rounded-xl bg-white dark:bg-slate-800 flex flex-col bg-clip-border ">
    <div className="flex pb-6 items-center justify-between">
        <div className="flex gap-1.5">
          <img className="rounded-full max-w-none w-12 h-12 border" src={user?.photo} />
        
        <div className="flex flex-col">
          <div>
            <a className="inline-block text-lg font-bold dark:text-white" href="#">{user?.name}</a>
          </div>
          <div className="text-slate-500  dark:text-slate-400">
            {formatDistanceToNow(createdAt)}
          </div>
        </div>
        </div>

        <div>



              <DropdownPost isDetails={isDetails} post={post}/>
        </div>
    </div>
    <p className="text-gray-500  dark:text-white">
      {body}
    </p>
    <div className="py-2">
      <div className="flex justify-between gap-1 ">
        {image &&
<img
  src={image}
  alt="post image"
  className="w-full h-64 rounded-tl-lg object-cover"
/>}
        
      </div>
 
    </div>

<div className="py-4 flex justify-between">
  
  {/* Likes */}
  <a className="inline-flex items-center" href="#">
        <span className="text-lg font-bold">{likesCount} </span>
<span className="ml-2">
      
      <BsHearts className="fill-rose-600 dark:fill-rose-400"/>
    </span>
  </a>

<div className="flex align-middle gap-2">


  {/* Comments */}

  <Link className="inline-flex items-center" to={`/postDetails/${_id}`}>
    <span className="text-md font-bold mr-2">{commentsCount} </span>
    <FaComments className="text-gray-600"  size={25}/>
  </Link>

  {/* Shares ✅ */}
  <p className="flex items-center">
    <span className="text-md font-bold mr-2">{sharesCount} </span> <FaShareSquare className="text-green-700"  size={20}/>
  </p>
</div>
</div>


<div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 pt-3 mt-3">

  {/* Like */}
  <button className="flex items-center gap-2 px-4 py-2 rounded-lg group hover:bg-blue-900 bg-gray-100 dark:hover:bg-gray-700 transition">

    <FaHeart className=" text-gray-500 group-hover:text-red-500 transition"/>


    <span className="text-sm font-medium text-gray-500 group-hover:text-amber-50  dark:text-gray-300">
      Like
    </span>
  </button>


  {/* Share */}
  <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">

    <FaShareSquare       className="text-gray-500 hover:text-green-500 transition" />

    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
      Share
    </span>
  </button>

</div>

  {/*add Comment */}
  <form onSubmit={handleSubmit(createComment)}>
    <div className="my-3 flex items-center gap-3">
      <Input {...register('content')} type="text" placeholder="Write a comment" endContent={<FaImages onClick={()=>inputFile.current.click()}  size={20}/>} />
      <input type="file" hidden ref={inputFile} onChange={getImageFile} />
      <Button type="submit"  disabled={isPending}  className="bg-teal-50">
      <BsSendFill  size={22} className="text-shadow-cyan-900"/>
      </Button>
    </div>
  </form>

{topComment ? (
  !isDetails && (
  <div className="media flex gap-3.5 pb-4" key={topComment?._id}>
    
    {topComment?.commentCreator?.photo ? (
      <img
        className="rounded-full w-12 h-12 object-cover"
        src={topComment.commentCreator.photo}
        alt={topComment.commentCreator.name}
      />
    ) : (
      <IoPersonCircleSharp className="w-12 h-12 text-gray-400" />
    )}

    <div className="media-body">
      <div>
        <span className="inline-block text-base font-bold mr-2">
          {topComment?.commentCreator?.name || "Unknown"}
        </span>

        <span className="text-slate-500 ml-2">
          {topComment?.createdAt
            ? formatDistanceToNow(topComment.createdAt)
            : ""}
        </span>
      </div>

      <p>{topComment?.content || ""}</p>
    </div>
  </div>)
) : (
  <p className="text-gray-400 text-sm text-center mb-2.5">No comments yet</p>
)}

{isDetails &&
      <Comments idPost={_id}/>

}
      


   
  </article>


    </>
  )
}
