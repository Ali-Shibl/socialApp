import axios from 'axios'
import {createContext, useEffect, useState} from 'react'


export const tokenContext=createContext('')


function TokenUserProvider({children}) {
    
const [token, setToken] = useState(()=>{
        return  localStorage.getItem('token')    
})

const [userData, setuserData] = useState(null)

async function getdataUser() {

 axios.get('https://route-posts.routemisr.com/users/profile-data',{
        headers:{
         Authorization: `Bearer ${token}`
        }
    }).then((res)=>{
        console.log(res)
setuserData(res.data.data.user)

    })
}

useEffect(() => {
  if (token) {
    getdataUser()
  }
}, [token]) 


    return <tokenContext.Provider value={{token , setToken , userData}}>
 
 {children}

    </tokenContext.Provider>
}
export default TokenUserProvider;