import './App.css'
import Footer from './component/Footer/Footer'
import Header from './component/Header/Header'
import Home from './component/Home/Home'
import { Routes,Route } from 'react-router-dom'
function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/menu' element={}/>
      <Route path='/page' element={}/>
      <Route path='/delivery' element={}/>
      <Route path='/news' element={}/>
      <Route path='/features' element={}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
