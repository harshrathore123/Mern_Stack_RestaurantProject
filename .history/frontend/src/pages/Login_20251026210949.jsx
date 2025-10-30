import { useState } from 'react';
import './login.css';
import { NavLink } from 'react-router-dom';
export default function Login() {
    const [logindata,setLoginData] = useState({
        username:"",
        password:""
    })
    return (
        <>
            <div className="container">
                {/* <!-- <div className="singup_modal" id="singup_modal"> --> */}
                <div className="wrapper">
                    {/* <!-- Heading Login --> */}
                    <h1>Login</h1>

                    {/* <!-- Username input div --> */}
                    <div className="input_box">
                        <input 
                        value={logindata.username}
                        onChange={(e)=>{setLoginData({...logindata,username:e.target.value})}}
                        type="text" placeholder="Username" />
                        <i className='bx  bx-user'  ></i>

                    </div>

                    {/* <!-- Password input div --> */}
                    <div className="input_box">
                        <input 
                                                value={logindata.password}
                        onChange={(e)=>{setLoginData({...logindata,password:e.target.value})}}
                        type="password" placeholder="Password"/>
                            <i className='bx  bx-lock'  ></i>
                    </div>

                    {/* <!-- Remember me checkbox --> */}
                    <div className="rememberme_checkbox">
                        
                        <a href="#">
                            Forgot Password?
                        </a>
                    </div>

                    {/* <!-- Login Button --> */}
                    <button className="login_button">
                        Login
                    </button>

                    {/* <!-- Register Button --> */}
                    <div className="register_link">
                        <p>Don't have an account?
                            <NavLink to="/signup" className={({ isActive }) => (isActive ? "active-link" : undefined)}>Register</NavLink></p>
                    </div>

                    {/* <!-- </div> --> */}
                </div>
            </div>
        </>
        )
}