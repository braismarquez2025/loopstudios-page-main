import logo from "./assets/images/logo.svg";
import facebook from "./assets/images/icon-facebook.svg";
import twitter from "./assets/images/icon-twitter.svg";
import pinterest from "./assets/images/icon-pinterest.svg";
import instagram from "./assets/images/icon-instagram.svg";

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer_containerMenu">
                <img src={logo} alt="logotipo" className="footer_logo"/>
                <nav>
                    <ul className="footer_nav">
                        <li className="text-preset-6">About</li>
                        <li className="text-preset-6">Careers</li>
                        <li className="text-preset-6">Events</li>
                        <li className="text-preset-6">Products</li>
                        <li className="text-preset-6">Support</li>
                    </ul>
                </nav>
            </div>

            <div className="footer_containerSocials">
                <div className="footer_icons">
                    <img src={facebook} alt="facebook-icon" />
                    <img src={twitter} alt="twitter-icon" />
                    <img src={pinterest} alt="pinterest-icon" />
                    <img src={instagram} alt="instagram-icon" />
                </div>

                <p className="footer_legal text-preset-6">© 2021 Loopstudios. All rights reserved.</p>
            </div>
        </footer>
    )
}