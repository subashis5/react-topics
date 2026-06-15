import Child from "./Child"

const Parent  = ()=>{
    console.log("Parent")
    const arr = ["Subashis","Debashish","Chinu"]
    return(
        <div>
            <Child name = {arr[0]} />
            <Child name="Debashish"></Child>
            <Child name="Shankar"></Child>
            <Child></Child>

        </div>
    )
}

export default Parent