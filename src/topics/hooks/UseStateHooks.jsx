import { useState } from "react"

const UseStateHooks = ()=>{
    // top level
//! const [initial value,update function] = useState(intital value)
    // const [x,y] = useState(100)
    // console.log(x)
    // console.log(y)

    const[count,setCount] = useState(0)

    function updateCount(){

        setCount(count+1)
    }
 


    // console.log(data)
    return(
        <div>
            <h1>UseStateHooks</h1>  
            <h2>Count: {count}</h2> <br />
            <button onClick={updateCount}>update</button>
        </div>
    )
}

export default UseStateHooks