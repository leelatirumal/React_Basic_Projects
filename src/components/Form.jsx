import React from "react";
import { useState } from "react";

export default function Form({ theme }) {
    const [formData, setFormData] = useState({
        name: "",
        email: ""
    });

    // Define styles based on the theme prop
    const isDark = theme === "dark";
    const bgClass = isDark ? "bg-dark text-white" : "bg-light text-dark";
    const inputClass = isDark ? "bg-secondary text-white border-secondary" : "bg-white text-dark";

    return (
        // We wrap everything in a div that applies the background and text color
        <div className={`min-vh-100 ${bgClass} p-5`}>
            <div className="container justify-content-center row mt-5">
                <form className="col-3">
                    <label htmlFor="name">Name:</label>
                    <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        className={`form-control mb-3 ${inputClass}`} 
                        value={formData.name} 
                        onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    />  
                    
                    <label htmlFor="email">Email:</label>
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        className={`form-control mb-3 ${inputClass}`} 
                        value={formData.email} 
                        onChange={(e) => setFormData({...formData, email: e.target.value})} 
                    />  
                    
                    <button type="submit" className={`btn ${isDark ? "btn-outline-light" : "btn-primary"}`}>
                        Submit
                    </button>
                </form>
            </div>

            <div className="container justify-content-center row mt-5">
                <div className="col-3 border-top pt-3">
                    <h4>Entered Data:</h4>
                    <p>Name: {formData.name}</p>
                    <p>Email: {formData.email}</p>
                </div>
            </div>
        </div>
    );
}