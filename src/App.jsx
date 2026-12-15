
import { BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Users from './pages/Products';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Settings from './pages/Settings'

function App() {

<MainLayout/>
  return (
    <>




 <BrowserRouter>
     <Routes>
        <Route element={<MainLayout/>}></Route>
        <Route path="/" element={<Navigate to={"dashboard"} replace/>}/>
        <Route path="dashboard" element={<Dashboard/>} />
        <Route path="users" element={<Users/>}/>
        <Route path="/products" element={<Products/>} />
        <Route path="/orders" element={<Orders/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="settings" element={<Settings/>} />
     </Routes>
</BrowserRouter>
    </>
  )
}

export default App
