import { useState } from "react"
export default function Counter() {
    const [value, setValue] = useState(0)

    function increment() {
        setValue(value + 1)
    }
    function decrement() {
        setValue(value - 1)
    }
    return (
        <div className="container-fluid">
            <div className="row">
                <h1 className="col-12">Counter</h1>
                <h4 className="col-12">{value}</h4>
            </div>
            <div className="row">
                <div className="col-4">
                    <button className="btn btn-primary" onClick={decrement}>-</button>
                </div>
                <div className="col-4">
                    <button className="btn btn-primary" onClick={increment}>+</button>
                </div>
            </div>
            <div cla></div>
        </div>
    )
}