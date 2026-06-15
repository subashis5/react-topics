const Child=(props)=>{
    const{name = "Default Value is here"} = props
    console.log("Child")
    return (
        <div>
        <h1>Hello {name.toUpperCase()}</h1>
        </div>
    )
}

export default Child