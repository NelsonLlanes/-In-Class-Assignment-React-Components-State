import { useState } from "react";
import App from "./App";
export default function Dashboard() {
    let [count1, setCount1] = useState(0)
    let [count2, setCount2] = useState(0)
    let [lastUp1, setLastUp1] = useState(null)
    let [lastUp2, setLastUp2] = useState(null)
    let totalCount = count1 + count2;
    
    
    
    function reset() {
        setCount1(prev => 0)
        setCount2(prev => 0)
    }



    return (
        <>
            <p className="">Total Count: {totalCount}</p>
            <App count={count1} setCount={setCount1} lastUp={lastUp1} setLastUp={setLastUp1} />
            <App count={count2} setCount={setCount2} lastUp={lastUp2} setLastUp={setLastUp2} />

            <button id="reset" className="p-[10px] rounded-[20px] bg-blue-200 " onClick={reset}> Reset </button>
        </>
    )
}