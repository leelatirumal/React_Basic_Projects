import React from "react";
import "./UserCard.css";
export default function UserCard(){
    return(
        <div className="container">
            <h1 className="text-center">User Card</h1>
            <div id="user-card-row " >
                <img className="user-photo" src="https://randomuser.me/api/portraits/men/32.jpg" alt="UserPhoto" />
                <div className="row">
                    <h4 className="col-12 text-center">John Doe</h4>
                    <p className="">Role:Software Engineer</p>
                    <p className="">Company:Tech Solutions Inc.</p>
                    <p className="">Location:New York, USA</p>
                </div>
            </div>
        </div>
    )
}