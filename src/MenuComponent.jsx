import logo from "./assets/images/logo.svg";
import close from "./assets/images/icon-close.svg";

import { useContext } from "react";
import { MenuContext } from "./context/MenuContext";
import { useEffect } from "react";

export const MenuComponent = () => {
    const { menu, setMenu } = useContext(MenuContext);

    useEffect(() => {
        if (menu) {
          document.body.style.overflow = "hidden"; 
        } else {
          document.body.style.overflow = "auto"; 
        }
    })


    return (
        <div className={`menu ${menu ? '' : "hidden"}`}>
            <div className="menu_container">
                <div className="menu_header">
                    <img src={logo} alt="logotipo" className="menu_header-logo"/>
                    <img src={close} alt="icon-close" className="menu_header-close" onClick={() => setMenu(!menu)}/>
                </div>

                <nav className="menu_nav">
                    <a href="" className="text-preset-5">About</a>
                    <a href="" className="text-preset-5">Careers</a>
                    <a href="" className="text-preset-5">Events</a>
                    <a href="" className="text-preset-5">Products</a>
                    <a href="" className="text-preset-5">Support</a>
                </nav>
            </div>
        </div>
    )
}