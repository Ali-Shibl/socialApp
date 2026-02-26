import React from "react";
import { Outlet } from "react-router-dom";
import img from '../../assets/o.jpg';


export default function LayoutAuth() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      {/* Auth Card */}
      <div className="w-full row  justify-between overflow-hidden ">

        {/* Left img:  */}
        <div className="hidden md:block md:w-1/2 ">

        <img src={img} alt="imgsocial"className="w-full h-dvh object-cover" loading="lazy" />

        </div>

        {/* Right : Form */}
        <div className="p-5 md:p-2 w-full md:w-1/2  ">

<div className=" lg:w-3/4 mx-auto p-5 bg-white rounded-3xl shadow-lg "><Outlet /></div>
          
        </div>

      </div>
    </div>
  );
}

