import './AuthHeader.css';
import { NavLink } from 'react-router-dom';
// Import images
import mainImage from "../../assets/IMAGE/MainImage.png";
import orderFoodImg from "../../assets/IMAGE/orderfood.png";
import callSign from "../../assets/IMAGE/callsign.png";
import logo from "../../assets/IMAGE/Logo.png";
import logoCover from "../../assets/IMAGE/LogoCover.png";
import { useNavigate } from 'react-router-dom';
import facebook from "../../assets/IMAGE/facebook.png";
import google from "../../assets/IMAGE/google.png";
import twitter from "../../assets/IMAGE/twitter.png";
import linkedin from "../../assets/IMAGE/linkdin.png";
import pinterest from "../../assets/IMAGE/p.png";
import save from "../../assets/IMAGE/save.png";
import whatsapp from "../../assets/IMAGE/whatsapp.png";
import instagram from "../../assets/IMAGE/instagram.png";
export default function AuthHeader(){
    const navigate = useNavigate();

    const handleLogout = (e) =>{
        e.preventDefault();
        localStorage.removeItem('loggedIn');
        navigate('/login');
        window.location.reload();
    }
    return(
        <>
                {/* <!-- Section 1 Header Part --> */}
            <div className="main">
        
                {/* <!-- Main Image on Header --> */}
                <img src={mainImage} alt="" width="1200" height="803"/>
        
                {/* <!-- Navbar --> */}
                <div className="navbar">
                    {/* <!-- Navbar Logo Image --> */}
                    <div className="navbarlogoimage">
                        {/* <!-- Navbar Detail --> */}
                        <div className="orderfooddetail">
                            <div className="orderfood">
                                <img src={orderFoodImg} alt="Clock icon for order foods 24/7"/>
                                <p>Order Foods 24/7</p>
                            </div>
        
                            <div className="contact">
                                <img src={callSign} alt="Phone icon"/>
                                <p>061 9876 5432</p>
                            </div>
                        </div>
        
                        {/* <!-- Navbar Social Media Icons --> */}
                        <div className="socialmediasign">
                            <img src={facebook} alt="Facebook icon"/>
                            <img src={google} alt="Google Plus icon"/>
                            <img src={twitter} alt="Twitter icon"/>
                            <img src={linkedin} alt="LinkedIn icon"/>
                            <img src={pinterest} alt="Pinterest icon"/>
                            <img src={save} alt="Save icon"/>
                            <img src={whatsapp} alt="WhatsApp icon"/>
                            <img src={instagram} alt="Instagram icon"/>
                        </div>
        
                        <div className="logoimg">
                            <img src={logo} alt="Food Restaurant logo"/>
                        </div>
                        <div className="navbarlogocoverimage">
                            <img src={logoCover} alt="Logo cover design" width="300"/>
                        </div>
                    </div>
        
                    {/* <!-- Added navigation links container --> */}
                    <nav className="navlinks">
                        <ul>
                            <li><NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : undefined)}>Home</NavLink></li>
                            <li><NavLink to="/menu" className={({ isActive }) => (isActive ? "active-link" : undefined)}>Menu</NavLink></li>
                            <li><NavLink to="/delivery" className={({ isActive }) => (isActive ? "active-link" : undefined)}>Delivery</NavLink></li>
                            <li><NavLink to="/news" className={({ isActive }) => (isActive ? "active-link" : undefined)}>News</NavLink></li>
                            <li><NavLink to="/features" className={({ isActive }) => (isActive ? "active-link" : undefined)}>Features</NavLink></li>
                            <li><NavLink to="/logout" onClick={handleLogout} className={({ isActive }) => (isActive ? "active-link" : undefined)}>Logout</NavLink></li>
                            <li><button className="tablebooking">Table Booking</button></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </>
    )
}