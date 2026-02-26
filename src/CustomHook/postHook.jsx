import { useQuery } from "@tanstack/react-query"
import axios from "axios"


export default function postHook(Keyquery , endPoint , isEnabled) {


  async function getPosts() {
     

     let {data} = await axios.get(`https://route-posts.routemisr.com/${endPoint}`,{
        headers:{
          Authorization:`Bearer ${localStorage.getItem('token')}`
        }
       })
       return data
      
    }


let {data , isLoading }=useQuery({
  queryFn:getPosts,
  queryKey:[...Keyquery],
  enabled:Boolean(isEnabled)
})




  return {data , isLoading }
}
