import React, { useEffect } from "react";
import { Icon } from "@iconify/react";
import "../../public/assets/css/header/header.scss"
import Notifications from "./Notifications";
import UserProfile from "./UserProfile";

const Header = () => {

    return (
        <>
            <header>
                <div id="menu-page">
                    <div id="menu">
                        <Icon icon={"solar:hamburger-menu-broken"} className="icone"/>
                    </div>
                    <div id="page">
                        <a href="">Tableau de bord</a>
                    </div>
                </div>
                <div id="userDashboard">
                    <Notifications />
                    <UserProfile />
                </div>
            </header>
        </>
    );
};

export default Header;

