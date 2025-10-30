import './App.css'
import {ToastContainer} from 'react-toastify';
import Footer from './component/Footer/Footer'
import Header from './component/Header/Header'
import Home from './component/Home/Home'
import { Routes,Route } from 'react-router-dom'
import Menu from './pages/Menu'
import Delivery from './pages/Delivery'
import News from './pages/News'
import Features from './pages/Features'
import Signup from './pages/Signup'
import Login from './pages/Login'
import AuthHeader from './component/Authentication_Header/AuthHeader'
import { useEffect, useState } from 'react';
function App() {
const [isAuthenticated,setIsAuthenticated] = useState(false);

useEffect(()=>{
  const loggedIn = localStorage.getItem('loggedIn') === 'true';
  setIsAuthenticated(loggedIn);
},[]);
  return (
    <>
<ToastContainer
  position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  closeOnClick
  pauseOnHover
  draggable
  className="custom-toast-container"
/>

    {/* Conditional Rendering for navbar */}
    {isAuthenticated? <AuthHeader/> : <Header/>}
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/menu' element={<Menu/>}/>
      <Route path='/delivery' element={<Delivery/>}/>
      <Route path='/news' element={<News/>}/>
      <Route path='/features' element={<Features/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login setIsAuthenticated={setIsAuthenticated}/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
