import React from 'react'
import NavApp from '../../Components/NavApp/NavApp'
import Footer from '../../Components/Footer/Footer'
import { Outlet } from 'react-router-dom'

export default function LayoutApp() {
  return (
    <>
    <NavApp />

<div className='container mx-auto px-3 xl:px-10 py-5'>
<Outlet></Outlet>
</div>

    <Footer/>
    
    
    </>
  )
}
