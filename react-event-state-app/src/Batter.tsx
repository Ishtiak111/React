import { useState } from "react"

export default function Batter(){
    const [run, setRun] = useState(0)
    const handleAdd1 = () => {
        setRun(run+1);
    }
    const handleAdd2 = () => {
        setRun(run+2);
    }
    const handleAdd3 = () => {
        setRun(run+3);
    }
    const handleAdd4 = () => {
        setRun(run+4);
    }
    const handleAdd6 = () => {
        setRun(run+6);
    }
    return (
        <div>
            <h2>Scoure: {run}</h2>
            <button onClick={handleAdd1}>Add 1</button>
            <button onClick={handleAdd2}>Add 2</button>
            <button onClick={handleAdd3}>Add 3</button>
            <button onClick={handleAdd4}>Add 4</button>
            <button onClick={handleAdd6}>Add 6</button>
        </div>
    )
}