import React, { useContext } from 'react';
import './navbar.css';
import salesi from '../Images/salesi.png';
import storesi from '../Images/storesi.png';
import noti from '../Images/noti.png';
import setti from '../Images/setti.png';
import ltheme from '../Images/ltheme.png';
import dtheme from '../Images/dtheme.png';
import { ThemeContext } from '../ThemeContext';
function Navbar() {

    const {isDarkMode,toggleTheme,menuoff}= useContext(ThemeContext);
    return (
        <div className={`fullnav${isDarkMode?"dark":""}${menuoff?"off":""}`}>
            <ul>
                <li className="navli"><img src={salesi} alt="salesicon"></img><span><a href="#">Sales overview</a></span></li>
                <li className="navli"><img src={storesi} alt="storesicon"></img><span><a href="#">Stores</a></span></li>
                <li className="navli"><img src={noti} alt="notiicon"></img><span><a href="#">Notifications</a></span></li>
                <li className="navli"><img src={setti} alt="settingsicon"></img><span><a href="#">Settings</a></span></li>
            <li className="navli"><img src={isDarkMode? dtheme:ltheme} alt="Themeicon"></img><button className="themebtn" onClick={toggleTheme}><span>{isDarkMode? "Dark Theme":"Light Theme"}</span></button></li>
            </ul>
        </div>
    );
}

export default Navbar;
