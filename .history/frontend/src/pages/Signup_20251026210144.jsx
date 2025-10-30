import { useState } from 'react';
import './Signup.css';
export default function Signup(){
  const [userdata,setUserData] = useState({
    fullname:"",
    email:"",
    password:"",
    phone_number:0,
    date_of_birth:""
  })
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
          type="text" id="dob2" placeholder="Date of Birth" required/>
        </div>

        <div class="rememberme_checkbox1">
          <a href="#">Forgot Password?</a>
        </div>

        <div class="login_button1">
          <button>Sign Up</button>
        </div>

        <div class="register_link1">
          <p>Already have an account?
            <a href="#" id="goLogin">Login</a>
          </p>
        </div>
    </div>

        </>
    )
}