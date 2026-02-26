import { useParams } from 'react-router-dom'
import Post from '../../Components/Post/Post'
import ShimmerPost from '../../Components/ShimmerPost/ShimmerPost'
import postHook from '../../CustomHook/postHook'

export default function PostDetails() {

    let {id}=useParams()

    
        let {data , isLoading } =postHook(['detailsPost' , id] , `posts/${id}` , true )
console.log(data)


return (
  <>

  <section className='w-full lg:w-2/4 mx-auto '>
    {isLoading ? (
          <ShimmerPost/>
       
    ) : data.data?.post? (
      <Post post={data.data?.post}  isDetails={true}/>
    ) : (
      <p>Post not found.</p>
    )}</section>
  </>
);

}
