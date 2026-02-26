import  { useContext } from "react";
import { tokenContext } from "../../Context/TokenContext";
import ShimmerPost from "../../Components/ShimmerPost/ShimmerPost";
import Post from "../../Components/Post/Post";
import postHook from "../../CustomHook/postHook";
import CreatePost from '../../Components/CreatePost/CreatePost'
import img from "../../assets/o.jpg";
export default function Profile() {

  
  const { userData } = useContext(tokenContext);

 let {data , isLoading } =postHook(['myPost'] , `users/${userData?._id}/posts?limit=10` , Boolean(userData?._id)  )







  return (

    <>
   
  <div className="bg-white rounded-lg shadow-xl pb-8">

    <div className="w-full h-[250px]" >
      <img src={img} className="w-full h-100 bg-cover rounded-tl-lg rounded-tr-lg" />
    </div>
    <div className="flex flex-col items-center -mt-20">
      <img src={userData?.photo} className="w-40 border-4 border-b-blue-950 rounded-full" />
      <div className="mt-2">
        <p className="text-2xl">{userData?.name}</p>
      </div>
    </div>

  </div>
  <div className="my-4 flex items-start flex-col xl:flex-row space-y-4 xl:space-y-0 xl:space-x-4">
    <div className="w-full flex flex-col 2xl:w-1/3 h-auto sticky top-20 ">
      <div className="flex-1 bg-white rounded-lg shadow-xl p-8">
        <h4 className="text-xl text-gray-900 font-bold">Personal Info</h4>
        <ul className="mt-2 text-gray-700">
          <li className="flex border-y py-2">
            <span className="font-bold w-24">Full name:</span>
            <span className="text-gray-700">{userData?.name}</span>
          </li>
          <li className="flex border-b py-2">
            <span className="font-bold w-24">Birthday:</span>
            <span className="text-gray-700">{userData?.dateOfBirth}</span>
          </li>
          <li className="flex border-b py-2">
            <span className="font-bold w-24">Joined:</span>
            <span className="text-gray-700">{userData?.createdAt}</span>
          </li>
          <li className="flex border-b py-2">
            <span className="font-bold w-24">Email:</span>
            <span className="text-gray-700">{userData?.email}</span>
          </li>

        </ul>
      </div>

    </div>
    <div className="flex flex-col w-full 2xl:w-2/3">

<CreatePost/>

    {/* posts */}
    {isLoading ? <ShimmerPost/> :
    
data?.data.posts?.length > 0 ?
    data.data.posts?.map(( post)=><Post key={post._id} post={post}/>)
    : <p className="bg-red-400 text-gray-100 rounded-4xl text-center p-5"> no posts </p>
    
    }

    </div>
  </div>

 </>

    
  );
}
