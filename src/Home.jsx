import { NavBar } from "./components/NavBar";
import DisplayController from "./DisplayController";
import { useState } from "react";
export function Home() {

    const [currentDisplay, setCurrentDisplay] = useState("User Card");
    const display=(name)=>{
        setCurrentDisplay(name);
    }


  return (
    
    <>
        <NavBar display={display} />
        <DisplayController display={currentDisplay} />
    
    </>
  );
}