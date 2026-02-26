import Posts from "../../Components/Posts/Posts";
import {
  FiHome,
  FiSettings,
  FiBookmark,
} from "react-icons/fi";
import {tokenContext} from '../../Context/TokenContext'
import { useContext } from "react";
import { Link } from "react-router-dom";


export default function Home() {

  let { userData }=useContext(tokenContext)







  return (
      <div className="flex gap-6">

        {/* LEFT SIDEBAR */}
        <aside className="hidden lg:block w-1/4 ">
          <div className="sticky top-20 h-[calc(100vh-7rem)] 
                          bg-white dark:bg-gray-800 
                          rounded-2xl p-5 shadow
                          flex flex-col gap-6">

            {/* Profile Card */}
            <div className="flex items-center gap-3 border-b pb-4 dark:border-gray-700">
              <div className="w-12 h-12 rounded-full">
                <img src={userData?.photo} alt="user" className="w-full" />
              </div>
              <div>
                <p className="font-bold">{userData?.name}</p>
                <span className="text-xs text-gray-500">{userData?.email}</span>
              </div>
            </div>

    {/* Menu */}
   {/* Menu with Icons */}
<nav className="flex flex-col gap-3">
  <button className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
    <FiHome className="text-lg" />
    Home
  </button>
  <button className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
    <FiBookmark className="text-lg" />
    Notifications
  </button>
  <Link to="/settings" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
    <FiSettings className="text-lg" />
    Settings
  </Link>
</nav>

            {/* Footer */}
<div className="mt-auto text-center text-xs text-gray-400">
  <div className="border-t border-gray-300 dark:border-gray-600 my-3"></div>
  <div className="flex items-center justify-center gap-2">
    <span className="text-blue-500">🌐</span>
    <span>© 2026 Social App</span>
  </div>
  <p className="text-gray-400 mt-1">Share your posts, comment, and connect with friends!</p>
</div>

          </div>
        </aside>

        {/* POSTS */}
        <main className="w-full lg:w-2/4">
          <Posts />
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="hidden lg:block w-1/4">
          <div className="sticky top-20 h-[calc(100vh-7rem)]
                          bg-white dark:bg-gray-800
                          rounded-2xl p-5 shadow
                          flex flex-col gap-6 overflow-auto">

                <h3 className="font-bold text-lg dark:text-white">Suggestions</h3>
    <hr className="dark:border-gray-700" />

    <div className="grid grid-cols-2 gap-4 ">
     
    </div>
           
          </div>
        </aside>

      </div>
    
  );
}


