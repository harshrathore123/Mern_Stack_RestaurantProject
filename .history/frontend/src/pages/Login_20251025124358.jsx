import './Login.css';
export default function Login(){
    return(
        <>
          <div class="container">

    {/* <!-- Signup Form --> */}
    <div class="wrapper1">
      <span class="close-btn">&times;</span>
      <form action="#">
        <h1>SignUp</h1>

        <div class="input_box1">
          <input type="text" placeholder="Username" required/>
          <i class='bx bx-user'></i>
        </div>

        <div class="input_box1">
          <input type="email" placeholder="Email" required/>
          <i class='bx bx-envelope'></i>
        </div>

        <div class="input_box1">
          <input type="password" placeholder="Password" required/>
          <i class='bx bx-lock'></i>
        </div>

        <div class="input_box1">
          <input type="password" placeholder="Confirm Password" required/>
          <i class='bx bx-lock'></i>
        </div>

        <div class="input_box1">
          <input type="text" id="dob2" placeholder="Date of Birth" required/>
        </div>

        <div class="rememberme_checkbox1">
          <label><input type="checkbox"/> Remember me</label>
          <a href="#">Forgot Password?</a>
        </div>

        <div class="login_button1">Sign Up</div>

        <div class="register_link1">
          <p>Already have an account?
            <a href="#" id="goLogin">Login</a>
          </p>
        </div>
      </form>
    </div>

  </div>
        </>
    )
}