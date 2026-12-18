import { api } from '../services/api';
import { useState, useEffect } from 'react'

function Dashboard() {

  const [dashboardData, setDashboardData] = useState({items:[]});
  const [loading, setLoading] = useState(false);


  const loadDashboardData = async () => {
    setLoading(true);

    try {
      const data = await api.getDashboard();
      console.log(setDashboardData(data));
    }
    catch (error) {
      console.log(error);
    } finally {
      setLoading();
    }
  }

  useEffect(() => {
    loadDashboardData()
  }, []);

  if (loading && !dashboardData) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-500 text-sm">
          Loading data...
        </p>
      </div>
    )
  }

  if (!dashboardData) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="text-5xl mb-3">📭</div>
        <h2 className="text-lg font-semibold text-gray-700">
          No Data Found
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          There is no data available right now.
        </p>
      </div>
    )
  }


  const statsItems = [

    {

      label: "Total Users",
      value: dashboardData.stats.totalUsers.toLocaleString(),


    },
    {
      label: "Active Users",
      value: dashboardData.stats.activeUsers.toLocaleString(),

    },

    {
      label: "Total Orders",
      value: dashboardData.stats.totalOrders.toLocaleString(),
    },
    {
      label: "Total Revenue",
      value: dashboardData.stats.revenue.toLocaleString(),

    }
  ]


  return (
    <>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statsItems.map((items,index) => (
       <div
          key={index}
          className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition duration-300"
        >
          <div className="flex items-center justify-between">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl`}>
              {items.label}
            </div>

            <span className="text-sm font-medium text-green-600">
             
            </span>
          </div>

          <div className="mt-5">
            <h3 className="text-2xl font-bold text-gray-800">
              {items.value}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
            
            </p>
          </div>
        </div>
      ))}
    </div>

     <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm">
    
      <div className="flex items-center justify-between p-5 border-b border-gray-200">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Orders
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Overview of your latest orders
          </p>
        </div>

        <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
          View All →
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left whitespace-nowrap">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr>
              <th className="px-5 py-4 font-semibold">Order ID</th>
              <th className="px-5 py-4 font-semibold">Customer</th>
                       <th className="px-5 py-4 font-semibold">Amount</th>
                       <th className="px-5 py-4 font-semibold">Status</th>

              <th className="px-5 py-4 font-semibold">Date</th>
          
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {dashboardData.recentOrders.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-5 py-4 text-sm font-medium text-indigo-600">
                  {order.id}
                </td>

                <td className="px-5 py-4 text-sm font-medium text-gray-800">
                  {order.customer}
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {order.amount.toLocaleString("en-IN")}
                </td>

                <td className={`px-5 py-4 text-sm text-gray-500
                   ${order.status === "Completed" ? "bg-green-100 text-green-500":
                    order.status === "Pending" ? "bg-orange-100 text-orange-500":
                 "bg-blue-100 text-blue-500"

                   }`}
                   
                   >
                {order.status}
                </td>

                <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                  ₹{order.date}
                </td>

               

                
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
      <div className="px-5 py-4 border-t border-gray-100 text-sm text-gray-500">

      </div>

    </div>
    </>
  );


}

export default Dashboard;