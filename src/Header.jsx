import logo from "./assets/images/logo.svg";
import hamburger from "./assets/images/icon-hamburger.svg";
import { useContext } from "react";
import { MenuContext } from "./context/MenuContext";


export const Header = () => {
    const { menu, setMenu } = useContext(MenuContext);

    return (
        <div className="container">
            <header className="header">
                <nav className="header_nav">
                    <img src={logo} alt="logotipo" className="header_nav-logo"/>
                    <img src={hamburger} alt="menu_desplegable" className="header_nav-menu" onClick={() => setMenu(!menu)}/>

                    <nav className="header_enlaces">
                        <p className="text-preset-6">About</p>
                        <p className="text-preset-6">Careers</p>
                        <p className="text-preset-6">Events</p>
                        <p className="text-preset-6">Products</p>
                        <p className="text-preset-6">Support</p>
                    </nav>
                </nav>

                <div className="header_content">
                    <h1 className="header_content-text text-preset-3">Immersive experiences that deliver</h1>
                </div>
            </header>
        </div>


        
    )
}