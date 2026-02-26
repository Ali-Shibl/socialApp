import postHook from '../../CustomHook/postHook'
import CreatePost from '../CreatePost/CreatePost'
import Post from '../Post/Post'
import ShimmerPost from '../ShimmerPost/ShimmerPost'

export default function Posts() {

 let {data , isLoading } =postHook(['homePosts'] , 'posts?limit=10' , true)
console.log(data)

  return (
    <>

    <CreatePost/>
    
    {isLoading ? Array.from({ length: 3 }).map((_, i) => (
    <ShimmerPost key={i} />
  )) :    data?.data?.posts?.map(( post)=><Post key={post._id} post={post}/>)}

    </>
  )
}
