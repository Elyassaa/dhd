import { MdDarkMode } from "react-icons/md";
import { CiLight } from "react-icons/ci";
import React, { useState,useEffect } from "react";
import { SearchBar } from "./components/SearchBar";

export default function App() {
  const [mode, setMode] = useState("light");

  function handleMode() {
    setMode(mode === "light" ? "dark" : "light");
  }
  useEffect(() => {
  if (mode === "dark") {
    document.documentElement.classList.add("dark");  // adds "dark" to <html>
  } else {
    document.documentElement.classList.remove("dark"); // removes it
  }
}, [mode]); 

  return (
    <main>
      <div
        className="my-container">
        <p>Hello</p>
        <div
          onClick={handleMode}
          className="w-9 h-9 rounded-full cursor-pointer flex items-center justify-center"
        >
          {mode === "light" ? (<MdDarkMode className="darkIcon" size={35} />):(<CiLight className="lightIcon" size={25} />
      )}  
        </div>
      </div>
      
    </main>
  );
}
