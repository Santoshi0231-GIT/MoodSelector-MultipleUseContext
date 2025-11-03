import React, { useContext } from "react";
import ThemeContext from "./ThemeContext";
import { LanguageContext } from "./LanguageContext";

const Home = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { language, toggleLanguage } = useContext(LanguageContext);

  const isLight = theme === "light";

  const styles = {
    backgroundColor: isLight ? "#f5f5f5" : "#333",
    color: isLight ? "#000" : "#fff",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  };

  const text =
    language === "english"
      ? "Welcome to our website!"
      : "हाम्रो वेबसाइटमा स्वागत छ!";

  return (
    <div style={styles} >
      <h2>{isLight ? "🌞 Light Theme" : "🌚 Dark Theme"} | {language}</h2>
      <p>{text}</p>
      <div className="flex flex-col justify-center  hover:amber-300 cursor-pointer ">
        <button onClick={toggleTheme}>Toggle Theme</button></div>
     <div>   <button onClick={toggleLanguage} style={{ marginLeft: "10px" }}>
          Switch Language
        </button>
      </div>
    </div>
  );
};

export default Home;
