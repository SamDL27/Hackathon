import { ToastContainer } from 'react-toastify'
import './App.css'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import Edit_Profile from './pages/Edit_Profile/Edit_Profile'
import Change_Password from './pages/Change_Password/Change_Password'
import Navbar from './components/Navbar'
import { Children } from 'react'
import { Navigate, Route, Routes,Outlet } from 'react-router'
import Home from './pages/Home/Home'
import All_Movies from './pages/All_Movies/All_Movies'

function Layout() {
  return (
    <Navbar>
      <Outlet/>  
    </Navbar>
  );
}

function App() {
  return (
    
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<Layout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/home/allMovies" element={<All_Movies/>}/>
        <Route path="/home/editProfile" element={<Edit_Profile />} />
        <Route path="/home/changePassword" element={<Change_Password />} />
       
      </Route>
    </Routes>
  );
}



 

export default App
