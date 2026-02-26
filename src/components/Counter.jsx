import { useState } from "react"
import "./Counter.css"
export default function Counter() {
    const [value, setValue] = useState(0)

    function increment() {
        setValue(value + 1)
    }
    function decrement() {
        setValue(value - 1)
    }
    return (
        <div className="container-fluid justify-content-center" id="counter-block">
            <div className="row justify-content-center">
                <h1 className="col-12 text-center">Counter</h1>
                <h1 className="col-12 text-center">{value}</h1>
            </div>
            <div className="row justify-content-around">
                <div className="col-4 text-end">
                    <button className="btn " onClick={decrement}>-</button>
                </div>
                <div className="col-4 text-start">
                    <button className="btn " onClick={increment}>+</button>
                </div>
            </div>
        </div>
    )
}