import { useState } from 'react';
import './Signup.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import { toast } from 'react-toastify';
export default function Signup(){
  const [userdata,setUserData] = useState({
    fullname:"",
    email:"",
    password:"",
    phone_number:"",
    date_of_birth:""
  })
  const navigate = useNavigate();
  const RegisterData = () =>{
    axios.post('http://localhost:3000/restaurant/signup',{userdata}).
    then((res)=>{
      console.log(res);
      toast.success(res.data.msg);
      navigate('/login');
      setUserData({
        fullname:"",
        email:"",
        password:"",
        phone_number:"",
        date_of_birth:""
      })
    }).
    catch((err)=>{
      toast.error(err.response?.data?.msg);
    })
  }
    return(
        <>

    {/* <!-- Signup Form --> */}
    <div class="wrapper1">
      
        <h1>SignUp</h1>

        <div class="input_box1">
          <input 
          value={userdata.fullname}
          onChange={(e)=>{setUserData({...userdata,fullname:e.target.value})}}
          type="text" placeholder="Fullname" required/>
          <i class='bx bx-envelope'></i>
        </div>

        <div class="input_box1">
          <input 
          value={userdata.email}
          onChange={(e)=>{setUserData({...userdata,email:e.target.value})}}
          type="email" placeholder="Email" required/>
          <i class='bx bx-lock'></i>
        </div>

        <div class="input_box1">
          <input 
          value={userdata.password}
          onChange={(e)=>{setUserData({...userdata,password:e.target.value})}}
          type="password" placeholder="Password" required/>
          <i class='bx bx-lock'></i>
        </div>

        <div class="input_box1">
          <input 
          value={userdata.phone_number}
          onChange={(e)=>{setUserData({...userdata,phone_number:e.target.value})}}
          type="number" placeholder="Phone Number" required/>
          <i class='bx bx-lock'></i>
        </div>

        <div class="input_box1">
          <input 
          value={userdata.date_of_birth}
          onChange={(e)=>{setUserData({...userdata,date_of_birth:e.target.value})}}
          type="text" id="dob2" placeholder="Date of Birth (YYYY/MM/DD)" required/>
        </div>

        <div class="rememberme_checkbox1">
          <a href="#">Forgot Password?</a>
        </div>

        <button class="login_button1" onClick={RegisterData}>Sign Up</button>

        <div class="register_link1">
          <p>Already have an account?
            <NavLink to="/login" className={({ isActive }) => (isActive ? "active-link" : undefined)} id="goLogin">Login</NavLink>
          </p>
        </div>
    </div>

        </>
    )
}