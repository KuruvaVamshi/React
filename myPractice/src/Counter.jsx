import { useState } from "react";

function Counter() {
    var [count, setCount] = useState(0)
    function increment() {
        setCount(count + 1)

    }
    return (
        <>
            <button onClick={() => setCount(count--)}>- </button>
            <label >Counter :{count}</label>
            <button onClick={increment}>+</button>


        </>
    )
}
export default Counter;