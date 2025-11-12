import React, { createContext, useState, useEffect } from "react";


const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };
  const [menuoff , setMenuoff]= useState(false);
const toggleMenu =()=>{
  setMenuoff((prev)=>!prev);

}
  
  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDarkMode);
  }, [isDarkMode, menuoff]);
  
  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme,menuoff,toggleMenu }}>
      {children}
    </ThemeContext.Provider>
  );
};


export { ThemeContext, ThemeProvider };
