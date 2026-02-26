import { createBrowserRouter, Navigate } from 'react-router-dom'
import LayoutApp from '../Layouts/LayoutApp/LayoutApp'
import Home from '../Pages/Home/Home'
import Profile from '../Pages/Profile/Profile'
import LayoutAuth from '../Layouts/LayoutAuth/LayoutAuth'
import Login from '../Pages/Login/Login'
import Register from '../Pages/Register/Register'
import NotFound from '../Pages/NotFound/NotFound'
import PostDetails from '../Pages/PostDetails/PostDetails'
import ProtectedMain from '../ProtectedRoute/ProtectedMain'
import ProtectedAuth from '../ProtectedRoute/ProtectedAuth'
import Settings from '../Pages/Settings/Settings'


export let router = createBrowserRouter([

  {path:'/', element:<ProtectedMain><LayoutApp/></ProtectedMain>  , children:[
    {index:true, element:<Home/>  },
    {path:"profile", element:<Profile/>  },
    {path:"settings", element:<Settings/>  },
    {path:"postDetails/:id", element:<PostDetails/>  },
  ]},


  {path:'/Auth', element:<ProtectedAuth><LayoutAuth/></ProtectedAuth>  , children:[
    {index:true, element:<Login/>  },
    {path:"register", element:<Register/>  },
  ]},
  {path:'*', element:<NotFound/>  },

]);
