import './App.css'
import Footer from './component/Footer/Footer'
import Header from './component/Header/Header'
import Home from './component/Home/Home'
import { Routes,Route } from 'react-router-dom'
import Menu from './pages/Menu'
import Page from './pages/Page'
import Delivery from './pages/Delivery'
import News from './pages/News'
import Features from './pages/Features'
import Login from './pages/Signup'
import Signup from './pages/Signup'
function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/menu' element={<Menu/>}/>
      <Route path='/delivery' element={<Delivery/>}/>
      <Route path='/news' element={<News/>}/>
      <Route path='/features' element={<Features/>}/>
      <Route path='/signup' element={<Signup/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
