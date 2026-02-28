import React from 'react'
import "./Toggle.css"
export default function Toggle({ theme, toggleFunction }) {
    const isDark = theme === "dark";

    return (
        <div className={`min-vh-100 ${isDark ? "bg-dark text-white" : "bg-light text-dark"}`}>
        <div className={`container p-3 ${isDark ? "bg-dark text-white" : "bg-light text-dark"}`}>
            <h1 className="text-center">Toggle Theme</h1>
            <div className="d-flex justify-content-center gap-3">
                <button 
                    className={`btn ${theme === "light" ? "btn-primary" : "btn-outline-secondary"}`} 
                    onClick={() => toggleFunction("light")}
                >
                    Light 
                </button>
                <button 
                    className={`btn ${theme === "dark" ? "btn-warning" : "btn-outline-dark"}`} 
                    onClick={() => toggleFunction("dark")}
                >
                    Dark 
                </button>
            </div>
        </div>
        </div>
    );
}