import  Sidebar  from "./Sidebar";
import { Outlet } from "react-router-dom"; 
import Topbar from './Topbar';
import { useState } from "react";
function MainLayout(){

  const [showSidebar, setShowSidebar] = useState(false)

    return(
        <>

        <div className="main flex">
             {/* sidebar  */}
             <Sidebar/>
 

             <div className="top-menu w-full">
                {/* TopMenu */}
             <Topbar/>
                <main>

<Outlet></Outlet>

                </main>

             </div>

        </div>


        </>

    )
}

export default MainLayout;