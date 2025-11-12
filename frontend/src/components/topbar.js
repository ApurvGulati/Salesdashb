import React, { useContext } from 'react';
import './topbar.css'
import Pic from '../Images/Pic.jpg';
import Menu from '../Images/Menu.png';
import { ThemeContext } from "../ThemeContext";

function TopBar() {

   const { isDarkMode ,menuoff, toggleMenu} = useContext(ThemeContext);
  return (
    <header className={`fulltopbar${isDarkMode?"dark":""}`}>
    <div className="topbarleft">
      <button className="menubtn" onClick={toggleMenu}><img src={Menu} alt="Menu" /></button>
      <span className="salesdashboardtitle"> Sales Dashboard</span>
    </div>
    <div>
      <span className="greeting">Hello User</span>
      <img className="profilepic" src={Pic} alt="Profile pic"></img>

    </div>
    </header>
  );
}

export default TopBar;
