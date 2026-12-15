import  Sidebar  from "./Sidebar";
import { Outlet } from "react-router-dom"; 
import Topbar from './Topbar';
function MainLayout(){

    return(
        <>

        <div className="main">
             {/* sidebar  */}
             <Sidebar/>


             <div className="top-menu">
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