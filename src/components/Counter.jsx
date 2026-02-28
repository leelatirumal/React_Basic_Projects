import { useState } from "react"
import "./Counter.css"
export default function Counter({ theme }) {
    const [value, setValue] = useState(0);
    const isDark = theme === "dark";

    function increment() { setValue(value + 1); }
    function decrement() { setValue(value - 1); }

    return (
        <div className={`min-vh-100 ${isDark ? "bg-dark text-white" : "bg-light text-dark"}`}>
        <div className={`container-fluid p-5 ${isDark ? "bg-dark text-white" : "bg-white text-dark"}`} id="counter-block">
            <div className="row justify-content-center">
                <h1 className="col-12 text-center">Counter</h1>
                <h1 className="col-12 text-center">{value}</h1>
            </div>
            <div className="row justify-content-around">
                <div className="col-4 text-end">
                    {/* Switch button style based on theme */}
                    <button className={`btn ${isDark ? "btn-outline-danger" : "btn-danger"}`} onClick={decrement}>-</button>
                </div>
                <div className="col-4 text-start">
                    <button className={`btn ${isDark ? "btn-outline-success" : "btn-success"}`} onClick={increment}>+</button>
                </div>
            </div>
        </div>
        </div>
    );
}