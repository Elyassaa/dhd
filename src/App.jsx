import { MdDarkMode } from "react-icons/md";
import React,{useState} from "react";


export default function App() {
  const [mode,setMode] = useState('light');
  function handleMode() {
       setMode(mode === "light" ? "dark" : "light");
  }
  return (
    <>
    <div className=" flex justify-between p-2 bg-fixed ">
      <p>
        Hello
      </p>
      <div onClick={handleMode}  className=" items-center w-10 h-10  rounded-full cursor-pointer bg-slate-100 p-1">
        <MdDarkMode size={30} className="hover:text-sky-800"/>

      </div>
    </div>
    </>
  );
}
