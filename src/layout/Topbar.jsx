import { useLocation, useNavigate } from "react-router-dom";
import { pageTitles } from "../config/navigation";
import { useState } from "react";

function Topbar(){

const navigate = useNavigate();
const location = useLocation();

const [open, setOpen] = useState(false)

    const pageTitle = pageTitles[location.pathname] || "Dashboard";

   

     return(
<>

<header className="w-full bg-white shadow-sm border-b w-100">
      <div className="flex items-center gap-4 px-4 py-3">

        {/* Hamburger Menu */}
        <button className="text-gray-700 text-2xl">
          ☰
        </button>

        {/* Heading */}
        
             <h5 className="text-xl font-semibold text-gray-800">
                {pageTitle}
        </h5>
       
      <div className="flex items-center gap-3 cursor-pointer relative " onClick={()=>(setOpen(!open))}>
      <img
        src="https://i.pravatar.cc/100"
        alt="Profile"
        className="w-10 h-10 rounded-full object-cover"
      />

      <div className="flex flex-col">
        <span className="text-sm font-semibold text-gray-800">
          Ashu Kumar
        </span>
        <span className="text-xs text-gray-500">
          Frontend Developer
        </span>
      </div>

    

   {
    open && (
        <div className="absolute right-0 mt-2 w-56 top-10
          bg-white border border-gray-200 rounded-lg
          shadow-lg z-50 p-2">

          <button className="flex items-center gap-3 w-full p-3 hover:bg-gray-100 rounded-md" onClick={()=>{ setOpen(false); navigate("/profile") }}>
            
            My Profile
          </button>

          <button className="flex items-center gap-3 w-full p-3 hover:bg-gray-100 rounded-md" onClick={()=>{setOpen(false); navigate('/settings')}}>
          
            Settings
          </button>

         

          <hr className="my-2" />

          <button className="flex items-center gap-3 w-full p-3 text-red-500 hover:bg-red-50 rounded-md" onClick={()=>{ alert('logging out') }}>
           
            Logout
          </button>

        </div>
    )
   }
    </div>

      </div>
    </header>

</>

     )


}

export default Topbar;