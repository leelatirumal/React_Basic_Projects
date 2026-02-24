import Counter from "./components/Counter"
import Form from "./components/Form"
import Toggle from "./components/Toggle"
import UserCard from "./components/UserCard"

export default function DisplayController({display}) {
  
    if(display==="Counter"){
        return <Counter/>
    }   
    else if(display==="Toggle"){
        return <Toggle/>
    }   
    else if(display==="User Card"){
        return <UserCard/>
    }
    else if(display==="Form"){
        return <Form/>
    }


}