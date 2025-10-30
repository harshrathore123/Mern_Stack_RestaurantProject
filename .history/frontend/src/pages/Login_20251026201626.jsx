export default function Login(){
    return(
        <>
        <div class="container">
    
        <!-- <div class="singup_modal" id="singup_modal"> -->
<div class="wrapper">
                <!-- Heading Login -->
                 <h1>Login</h1>

                 <!-- Username input div -->
                 <div class="input_box">
                    <input type="text" placeholder="Username"/>
                    <i class='bx  bx-user'  ></i> 
                     
                 </div>

                 <!-- Password input div -->
                 <div class="input_box">
                    <input type="password" placeholder="Password">
                    <i class='bx  bx-lock'  ></i> 
                 </div>

                 <!-- Remember me checkbox -->
                 <div class="rememberme_checkbox">
                    <label>
                        <input type="checkbox"/>Remember me
                    </label>

                    <a href="#">
                        Forgot Password?
                    </a>
                 </div>

                 <!-- Login Button -->
                 <div class="login_button">
                    Login
                 </div>

                 <!-- Register Button -->
                 <div class="register_link">
                    <p>Don't have an account?
                    <a href="#">Register</a></p>
                 </div>

        <!-- </div> -->
</div>
        </>
    )
}