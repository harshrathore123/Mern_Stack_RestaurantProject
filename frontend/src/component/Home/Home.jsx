
import aboutTopLeftBacksideCover from "../../assets/IMAGE/about_top_left_baackside_cover_image.png";
import aboutTopLeftBackside from "../../assets/IMAGE/about_top_left_baackside_image.png";
import aboutTopLeftFrontsideCover from "../../assets/IMAGE/about_top_left_frontside_cover_image.png";
import aboutTopLeftFrontside from "../../assets/IMAGE/about_top_left_frontside_image.png";
import aboutRightCorner from "../../assets/IMAGE/about_bottom_right_corner_image.png";
import bottomPartBackground from "../../assets/IMAGE/bottom_part_background.png";
import aboutBottomRightImage from "../../assets/IMAGE/about_us_bottom_part_right_image.png";
import aboutBottomLeftCover from "../../assets/IMAGE/about_us_bottom_part_left_coverimage.png";
import aboutBottomLeftCorner from "../../assets/IMAGE/about_us_or_experience_btwstart_image.png";
import Delight_Main_Image from "../../assets/IMAGE/Delight_Main_Image.png";
import Delight_Main_FirstCoverCard from "../../assets/IMAGE/Delight_Main_FirstCoverCard.png";
import Delight_Main_firstimage from "../../assets/IMAGE/Delight_Main_firstimage.png";
import Delight_Main_SecondCoverCard from "../../assets/IMAGE/Delight_Main_SecondCoverCard.png";
import Delight_Main_secondimage from "../../assets/IMAGE/Delight_Main_secondimage.png";
import Delight_Main_thirdimage from "../../assets/IMAGE/Delight_Main_thirdimage.png";
import Delight_Main_fourthimage from "../../assets/IMAGE/Delight_Main_fourthimage.png";
import Delight_Main_fifthimage from "../../assets/IMAGE/Delight_Main_fifthimage.png";
import Delight_Main_sixthimage from "../../assets/IMAGE/Delight_Main_sixthimage.png";
import Delight_Main_seventhimage from "../../assets/IMAGE/Delight_Main_seventhimage.png";
import Delight_Main_eightimage from "../../assets/IMAGE/Delight_Main_eightimage.png";
import AmazingDelicious_Top_RightCorner from "../../assets/IMAGE/AmazingDelicious_Top_RightCorner.png";
import AmazingDelicious_maincontainer from "../../assets/IMAGE/AmazingDelicious_maincontainer.png";
import AmazingDelicious_FirstLeft_image from "../../assets/IMAGE/AmazingDelicious_FirstLeft_image.png";
import AmazingDelicious_FirstLeft_image2 from "../../assets/IMAGE/AmazingDelicious_FirstLeft_image2.png";
import AmazingDelicious_Right_ContentImage from "../../assets/IMAGE/AmazingDelicious_Right_ContentImage.png";
import AmazingDelicious_SecondLine_Right_image from "../../assets/IMAGE/AmazingDelicious_SecondLine_Right_image.png";
import AmazingDelicious_ThirdLine_Left_image from "../../assets/IMAGE/AmazingDelicious_ThirdLine_Left_image.png";
import AmazingDelicious_BottomLeft_Corner from "../../assets/IMAGE/AmazingDelicious_BottomLeft_Corner.png";
import MobileApp_MainImage from "../../assets/IMAGE/MobileApp_MainImage.png";
import MobileApp_MobileImage from "../../assets/IMAGE/MobileApp_MobileImage.png";
import MobileApp_GooglePlayImage from "../../assets/IMAGE/MobileApp_GooglePlayImage.png";
import MobileApp_IOSImage from "../../assets/IMAGE/MobileApp_IOSImage.png";
import './Home.css'

export default function Home(){
    return(
        <>
        {/* <!-- Center Part of Header --> */}
        <div className="content_on_header">
            <div className="overlay">
                <h1>Foody love</h1>
                <p>
                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium,
                    totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi.
                </p>
                <button>Click here</button>
            </div>
        </div>

        {/* <!-- Section 2 Top Part --> */}
    <div className="about_us_top_container">
        <div className="about_us_left_images">
            <div className="about_us_left_backside_cover_image">
                <img src={aboutTopLeftBacksideCover} alt=""/>
            </div>
            <div className="about_us_left_backside_image">
                <img src={aboutTopLeftBackside} alt=""/>
            </div>
            <div className="about_us_left_frontside_cover_image">
                <img src={aboutTopLeftFrontsideCover} alt=""/>
            </div>
            <div className="about_us_left_frontside_image">
                <img src={aboutTopLeftFrontside} alt=""/>
            </div>
        </div>
        <div className="about_us_right_content">
            <h2>About us</h2>
            <h1>WE ARE TASTY</h1>
            <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                industry's
                stan
            </p>
            <p>
                dard dummy text ever since the 1500s,when an unknown printer took a galley of type and scrambled it to
                make a
                type specimen book. It has survived not only five centuries, but also the leap into electronic typeset-
                tingdard
                dummy text ever since the 1500s,when an unknown printer took a galley of type and scrambled it to make a
                type
                specimen book. It has survived not only five centuries, but also the leap into electronic typesetting
            </p>
            <button className="about_us_right_content_button">Click here</button>
        </div>
        <div className="about_us_right_corner_image">
            <img src={aboutRightCorner} alt=""/>
        </div>
    </div>

    {/* <!-- Section 2 Bottom Part --> */}
    <div className="about_us_bottom_container">
        <img src={bottomPartBackground} alt="" width="1200" height="975"/>
        <div className="about_us_bottom_left_image"
        style={{backgroundImage: `url(${aboutBottomLeftCover})`}}>
            <div className="about_us_bottom_left_content">
                <h2>Special Recipes</h2>
                <h1>TASTE OF PRECIOUS</h1>
                <p id="content_first_para">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                    industry's
                    stan
                </p>
                <p id="content_second_para">
                    dard dummy text ever since the 1500s,when an unknown printer took a galley of type and scrambled it
                    to make a
                    type specimen book. It has survived not only five centuries, but also the leap into electronic
                    type-settingdard
                    dummy text ever since the 1500s,when an unknown printer took a galley of type and scrambled it to
                    make a type
                    specimen book. It has survived not only five centuries, but also the leap into electronic
                    typesetting
                </p>
                <button>Click here</button>
            </div>
        </div>
        <div className="about_us_bottom_right_image">
            <img src={aboutBottomRightImage} alt=""/>
        </div>

        <div className="about_us_left_bottom_corner_image">
            <img src={aboutBottomLeftCorner} alt="" width="205" height="357"/>
        </div>
    </div>

    {/* <!-- Section 3 DelightExperience Part --> */}
    <div className="DelightExp_container">
        <img src={Delight_Main_Image} alt="" className="DelightExp_container_image" width="1200px"
            height="1018"/>
        {/* <!-- Top Content of Delight Expereience --> */}
        <div className="DelightExp_Center_Text">
            <h2 style={{textAlign:"center"}}>Delightful</h2>
            <h1>EXPERIENCE</h1>
        </div>

        {/* <!-- Four Box --> */}
        <div className="DelightExp_fourbox">
            {/* <!-- First Four Box --> */}
            <div className="DelightExp_firstlinecards">
                <div className="DelightExp_card">
                    <img className="DelightExp_coverimage" src={Delight_Main_FirstCoverCard} alt=""/>
                    <img className="DelightExp_mainimage" src={Delight_Main_firstimage} alt=""/>
                </div>
                <div className="DelightExp_card">
                    <img className="DelightExp_coverimage" src={Delight_Main_SecondCoverCard} alt=""/>
                    <img className="DelightExp_mainimage" src={Delight_Main_secondimage} alt=""/>

                </div>
                <div className="DelightExp_card">
                    <img className="DelightExp_coverimage" src={Delight_Main_FirstCoverCard} alt=""/>
                    <img className="DelightExp_mainimage" src={Delight_Main_thirdimage} alt=""/>
                    <div className="DelightExp_thirdimage_overlay">
                        <h2>ITALIAN SOURCE<br/>MUSHROOM</h2>
                        <p>$12</p>
                        <button type="button">Click here</button>
                    </div>
                </div>
                <div className="DelightExp_card">
                    <img className="DelightExp_coverimage" src={Delight_Main_SecondCoverCard} alt=""/>
                    <img className="DelightExp_mainimage" src={Delight_Main_fourthimage} alt=""/>
                </div>
            </div>

            {/* <!-- Second Four Box --> */}
            <div className="DelightExp_secondlinecards">
                <div className="DelightExp_card">
                    <img className="DelightExp_coverimage" src={Delight_Main_FirstCoverCard} alt=""/>
                    <img className="DelightExp_mainimage" src={Delight_Main_fifthimage} alt=""/>
                </div>
                <div className="DelightExp_card">
                    <img className="DelightExp_coverimage" src={Delight_Main_SecondCoverCard} alt=""/>
                    <img className="DelightExp_mainimage" src={Delight_Main_sixthimage} alt=""/>
                </div>
                <div className="DelightExp_card">
                    <img className="DelightExp_coverimage" src={Delight_Main_FirstCoverCard} alt=""/>
                    <img className="DelightExp_mainimage" src={Delight_Main_seventhimage} alt=""/>
                </div>
                <div className="DelightExp_card">
                    <img className="DelightExp_coverimage" src={Delight_Main_SecondCoverCard} alt=""/>
                    <img className="DelightExp_mainimage" src={Delight_Main_eightimage} alt=""/>
                </div>
            </div>


        </div>
        <div className="DelightExp_bottom_right_corner_image">
            <img src={AmazingDelicious_Top_RightCorner} alt=""/>
        </div>
    </div>

    {/* <!-- Section 4 AmazingDelicious Part --> */}
    <div className="amazingdelicious_maincontainer">
        <img src={AmazingDelicious_maincontainer} alt="" width="1520" height="2130"/>
        {/* <!-- Top Content of Amazing Delicious --> */}
        <div className="amazingdelicious_Center_Text">
            <h2 style={{textAlign:"center"}}>Amazing</h2>
            <h1>DELICIOUS</h1>
        </div>

        {/* <!-- First Part --> */}
        <div className="amazingdelicious_left_firstpart">
            <img src={AmazingDelicious_FirstLeft_image} alt=""/>
            <img src={AmazingDelicious_FirstLeft_image2} alt=""/>
        </div>
        <div className="amazingdelicious_right_firstpart">
            <h2>Drinks</h2>
            {/* <!-- <div className="amazingdelicious_right_single-line"> --> */}
            <div className="amazingdeliciousfirstline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousSecondline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousThirdline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousFourthline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousFifthline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            {/* <!-- </div> --> */}

        </div>

        {/* <!-- Second Part --> */}
        <div className="amazingdelicious_left_secondpart">
            <img src={AmazingDelicious_SecondLine_Right_image} alt=""/>
        </div>
        <div className="amazingdelicious_right_secondpart">
            <h2>Main course</h2>
            <div className="amazingdeliciousfirstline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousSecondline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousThirdline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousFourthline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousFifthline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>
        </div>

        {/* <!-- Third Part --> */}
        <div className="amazingdelicious_left_thirdpart">
            <img src={AmazingDelicious_ThirdLine_Left_image} alt=""/>
        </div>
        <div className="amazingdelicious_right_thirdpart">
            <h2>Desserts</h2>
            <div className="amazingdeliciousfirstline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousSecondline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousThirdline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousFourthline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>

            <div className="amazingdeliciousFifthline">
                <img src={AmazingDelicious_Right_ContentImage} alt=""/>
                <span className="menu-item">Tuna Roast Source</span>
                <span className="dot_item">..................................................................</span>
                <span className="price">$24.5</span>
            </div>
        </div>
        <div className="amazingdelicious_bottomleft">
            <img src={AmazingDelicious_BottomLeft_Corner} alt=""/>
        </div>
    </div>

    {/* <!-- Section 5 MobileApp Part --> */}
    <div className="MobileApp_Container">
        <img className="MobileView" src={MobileApp_MainImage} alt=""/>

        <div className="MobileApp_MobileView">
            <img src={MobileApp_MobileImage} alt=""/>
        </div>

        <div className="MobileApp_CenterContent">
            <p className="happy">Happy to Announce</p>
            <h1>MOBILE APP</h1>
            <p className="subtext">IS AVAILABLE IN EVERY OS PLATFORM.</p>

        </div>

        <div className="MobileApp_CenterBottom_left">
            <img src={MobileApp_GooglePlayImage} alt=""/>
        </div>

        <div className="MobileApp_CenterBottom_right">
            <img src={MobileApp_IOSImage} alt=""/>
        </div>
    </div>
        </>
    )
}