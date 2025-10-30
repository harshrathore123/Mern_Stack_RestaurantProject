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
function App() {

  return (
    <>
    <ToastContainer
      position="top-center"
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
  style={{ margin: 0, padding: 0, width: '100%' }}
    />
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/menu' element={<Menu/>}/>
      <Route path='/delivery' element={<Delivery/>}/>
      <Route path='/news' element={<News/>}/>
      <Route path='/features' element={<Features/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
