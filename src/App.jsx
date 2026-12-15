import {Navigate, BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css'
import MainLayout from  './layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Products from './pages/Products'
import Profile from './pages/Products';
import Settings from './pages/Settings';
import Users from './pages/Users';



function App() {

  return (
    <>

    <BrowserRouter>
    <Routes>
      <Route element={<MainLayout />}>
      <Route path="/" element={<Navigate to={"/dashboard"} replace />} />
           <Route path="/Dashboard" element={<Dashboard/>} />
          <Route path="/Orders" element={<Orders/>} />
          <Route path="/Products" element={<Products/>} />
          <Route path="/Profile" element={<Profile/>}/>
          <Route path="/Settings" element={<Settings/>} />
          <Route path="/Users" element={<Users/>} />
      </Route>
    </Routes>
    </BrowserRouter>
      


    </>
  )
}

export default App
