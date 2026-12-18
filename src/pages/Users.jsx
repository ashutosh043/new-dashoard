import { api } from '../services/api';
import {useState, useEffect}  from 'react';

function Users(){
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(false);


    const loadUserData = async ()=>{
      setLoading(true);

      try{
          const datas = await api.getData();
          setUserData(datas)

          console.log(userData)
      }
      catch(error){
          console.log(error)
      }
      finally{
 setLoading(false);
      }
    }

     useEffect(() => {
    loadUserData()
  }, []);



    
     return(
<>


<div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm">

      {/* Header */}
      <div className="flex justify-between items-center p-5 border-b border-gray-200">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            All Users
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage your registered users
          </p>
        </div>

        <button className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700">
          + Add User
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left whitespace-nowrap">

          <thead className="bg-gray-50">
            <tr className="text-xs uppercase text-gray-500">
              <th className="px-6 py-4 font-semibold">User</th>
              <th className="px-6 py-4 font-semibold">Email</th>
              <th className="px-6 py-4 font-semibold">Role</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Joined</th>
              <th className="px-6 py-4 font-semibold">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {userData.items.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-gray-50 transition-colors"
              >
                {/* User */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold text-sm">
                      {user.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-gray-800">
                      {user.name}
                    </span>
                  </div>
                </td>

                {/* Email */}
                <td className="px-6 py-4 text-sm text-gray-600">
                  {user.email}
                </td>

                {/* Role */}
                <td className="px-6 py-4 text-sm text-gray-700">
                  {user.role}
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[user.status]}`}>
                    {user.status}
                  </span>
                </td>

                {/* Joined */}
                <td className="px-6 py-4 text-sm text-gray-500">
                  {user.joined}
                </td>

                {/* Action */}
                <td className="px-6 py-4">
                  <button className="text-gray-500 hover:text-indigo-600 font-semibold">
                    ⋮
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* Footer */}
      <div className="p-5 border-t border-gray-100 text-sm text-gray-500">
     
      </div>

    </div>


</>

     )


}

export default Users;