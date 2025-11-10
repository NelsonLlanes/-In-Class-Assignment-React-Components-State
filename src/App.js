import { useState } from "react"
export default function App({ count, setCount, lastUp, setLastUp }) {

  function counter() {
    setCount(prev => prev + 1)
    setLastUp(new Date());
  }


  return (
    <>
      <div id="counter">
        <p className="text-gray-100 w-fit"> Counter : {count}</p>
        <p className="text-gray-100 w-fit"> last up : {lastUp ? lastUp.toLocaleString() : "no Date"}</p>

          <button onClick={counter} className="p-[10px] rounded-[20px] bg-blue-200 "> clickMe</button>
        </div>
        </>
        )
}