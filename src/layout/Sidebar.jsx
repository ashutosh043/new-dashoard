import {NavLink} from 'react'

function Sidebar(){

return(
    <>

    <div className="">
       <nav>
      <NavLink to="/"></NavLink>
 <NavLink to="/Dashboard"></NavLink>
  <NavLink to="/Orders"></NavLink>
   <NavLink to="/Products"></NavLink>
    <NavLink to="/Profile"></NavLink>
     <NavLink to="/Settings"></NavLink>
      <NavLink to="/Users"></NavLink>
       
       </nav>
    </div>
    
    </>
)

}


export default Sidebar;