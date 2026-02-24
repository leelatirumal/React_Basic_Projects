export function NavBar({display}) {
  return (
    
    <>
        <div className=" container-fluid row "> 
            <button className="btn col-3" onClick={()=>display("Counter")}>Counter</button>
            <button className="btn col-3" onClick={()=>display("Toggle")}>Toggle</button>
            <button className="btn col-3" onClick={()=>display("User Card")}>User Card</button>
            <button className="btn col-3" onClick={()=>display("Form")}>Form</button>
        </div>
    </>
  );
}