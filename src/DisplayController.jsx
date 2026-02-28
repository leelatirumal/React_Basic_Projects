import Counter from "./components/Counter"
import Form from "./components/Form"
import Toggle from "./components/Toggle"
import UserCard from "./components/UserCard"
import { useState } from "react"
import { useEffect } from "react"
export default function DisplayController({display}) {
  
    const [theme,setTheme]=useState("light")
    const toogleFunction=(color)=>{
        setTheme(color)
    }
    useEffect(()=>{
    },[theme])


    if(display==="Counter"){
        return <Counter theme={theme}/>
    }   
    else if(display==="Toggle"){
        return <Toggle theme={theme} toggleFunction={toogleFunction}/>
    }   
    else if(display==="User Card"){
        return <UserCard theme={theme}/>
    }
    else if(display==="Form"){
        return <Form theme={theme} />
    }


}