import { NavLink } from 'react-router-dom'
import { navigation } from '../config/navigation'
function Sidebar() {

    return (
        <>

            <div className="">



                <aside className="w-64 bg-gray-900 text-white flex flex-col p-5">

                    <div className="flex items-center gap-3 mb-10">
                        <div className="bg-indigo-600 p-2 rounded-lg">
                            <i data-lucide="layers" className="w-6 h-6"></i>
                        </div>
                        <h1 className="text-xl font-bold tracking-wide">
                            NEXORA
                        </h1>
                    </div>

                    {navigation.map((group) => (
                        <div className="text-gray-500 text-xs font-semibold mb-4" key={group.title}>
                            <p > {group.title} </p>


                            <nav className="space-y-2">

                                {group.items.map((item) => (
                                    <NavLink key={item.id} to={item.path} className={({isActive})=>`flex items-center gap-3 px-4 py-3
        text-gray-300 hover:bg-gray-800 rounded-lg transition ${isActive ? " bg-indigo-600 rounded-lg text-white" : " text-gray-300"}` }  >  
                                     <item.icon/>
                                        {item.label}
                                    </NavLink>
                                ))}

                                {/* <a href="#" className="flex items-center gap-3 px-4 py-3
        bg-indigo-600 rounded-lg text-white">
                            <i data-lucide="layout-dashboard"></i>
                            <span>Dashboard</span>
                        </a>

                        <a href="#" className="flex items-center gap-3 px-4 py-3
        text-gray-300 hover:bg-gray-800 rounded-lg transition">
                            <i data-lucide="users"></i>
                            <span>Users</span>
                        </a>

                        <a href="#" className="flex items-center gap-3 px-4 py-3
        text-gray-300 hover:bg-gray-800 rounded-lg transition">
                            <i data-lucide="shopping-bag"></i>
                            <span>Products</span>
                        </a>

                        <a href="#" className="flex items-center gap-3 px-4 py-3
        text-gray-300 hover:bg-gray-800 rounded-lg transition">
                            <i data-lucide="chart-pie"></i>
                            <span>Analytics</span>
                        </a>

                        <a href="#" className="flex items-center gap-3 px-4 py-3
        text-gray-300 hover:bg-gray-800 rounded-lg transition">
                            <i data-lucide="message-square"></i>
                            <span>Messages</span>
                            <span className="ml-auto bg-red-500 text-xs px-2 py-1 rounded-full">
                                4
                            </span>
                        </a> */}

                            </nav>
                        </div>
                    ))}








                </aside>



            </div>

        </>
    )

}


export default Sidebar;