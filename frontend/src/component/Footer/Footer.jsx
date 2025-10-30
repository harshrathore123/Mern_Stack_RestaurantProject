import Footer_Main_Image from "../../assets/IMAGE/Footer_Main_Image.png";
import Footer_Left_Center_Corner_Image from "../../assets/IMAGE/Footer_Left_Center_Corner_Image.png";
import AmazingDelicious_Top_RightCorner from "../../assets/IMAGE/AmazingDelicious_Top_RightCorner.png";
import facebook from "../../assets/IMAGE/facebook.png";
import google from "../../assets/IMAGE/google.png";
import twitter from "../../assets/IMAGE/twitter.png";
import linkdin from "../../assets/IMAGE/linkdin.png";
import p from "../../assets/IMAGE/p.png";
import save from "../../assets/IMAGE/save.png";
import whatsapp from "../../assets/IMAGE/whatsapp.png";
import instagram from "../../assets/IMAGE/instagram.png";
import './Footer.css'

export default function Footer(){
    return(
        <>
        {/* <!-- Section 6 Footer Part --> */}
        <div className="Footer_Main_Container">
        {/* <!-- Footer Main Container Image --> */}
        <img src={Footer_Main_Image} alt=""/>

        {/* <!-- Footer Left Corner Container --> */}
        <div className="Footer_Left_Center_Corner_Image">
            <img src={Footer_Left_Center_Corner_Image} alt=""/>
        </div>

        {/* <!-- Footer Left Side COntainer--> */}
        <div className="Footer_Left_Side_Content">
            <h1>Take it easy with location</h1>
            <p>
                112-Legere ancillae vix ne.<br />
                Te elit putent propriae eum,<br />
                aliquip nominati
            </p>
            <p>
                phone: 00 000 000<br />
                Email: support@templatamela.com
            </p>
        </div>
        {/* <!-- Footer Left Bottom Side Container --> */}
        <div className="Footer_Left_Side_Content_Bottom">
            <div className="Footer_socialmediasign">
                <img style={{marginLeft: "16px"}} src={facebook} alt="Facebook icon"/>
                <img style={{marginLeft: "16px"}} src={google} alt="Google Plus icon"/>
                <img style={{marginLeft: "16px"}} src={twitter} alt="Twitter icon"/>
                <img style={{marginLeft: "16px"}} src={linkdin} alt="LinkedIn icon"/>
                <img style={{marginLeft: "16px"}} src={p} alt="Pinterest icon"/>
                <img style={{marginLeft: "16px"}} src={save} alt="Save icon"/>
                <img style={{marginLeft: "16px"}} src={whatsapp} alt="WhatsApp icon"/>
                <img style={{marginLeft: "16px"}} src={instagram} alt="Instagram icon"/>
            </div>
        </div>
        {/* <!-- Footer Center Side Container --> */}
        <div className="Footer_Center_Side_Content">
            <h1>Working Hours</h1>
            <div>
                <h2>Monday To Friday</h2>
                <p>8:00am to 10:00pm(Breakfast)</p>
                <p>11:00am to 10:00pm(Lunch/Diner)</p>
            </div>
            <div style={{marginTop: "1.5rem"}}>
                <h2>Saturday &amp; Sunday</h2>
                <p>10:00am to 11:00pm(Brunch)</p>
                <p>11:00am to 12:00pm(Lunch/Dinner)</p>
            </div>

        </div>
        {/* <!-- Footer Right Side Form Container --> */}
        <div className="Footer_Right_Side_Content">
            <form>
                <h1>Feedback form</h1>
                <input type="text" placeholder="Name" />
                <input type="email" placeholder="Email" />
                <input type="tel" placeholder="Phone" />
                <textarea placeholder="Message"></textarea>
                <button type="submit">Submit</button>
            </form>
        </div>

        {/* <!-- Footer Right Center Corner --> */}
        <div className="Footer_Right_Center_Corner_Image">
            <img src={AmazingDelicious_Top_RightCorner} alt=""/>
        </div>
    </div>

    {/* <!-- Finishing Line with Copyright --> */}
    <div className="copyright">
        <p>Copyright &copy; 2016 PSDFreebies.com</p>
    </div>
        </>
    )
}