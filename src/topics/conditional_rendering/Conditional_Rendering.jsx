const Conditional_Rendering = ()=>{
//! conditional rendering

// 1. ternary operator  (condition? true : false)
// 2. short circuit logical AND (condition && true) (it try to always convert into boolean true value if it possible then it concvert into boolean true value otherwise it will print in string format like ex - 0)
//3. nullish operator (null || undefined ?? true)
//4. optional chaining (?)
//5.  short circuit logical OR (variable  = true || default value) 

    let status = null

    let value = null
    let res = value || "default value will execute"
    console.log(res)
    return (
        <div>
{
status === true?<h1>🌞 (sun)</h1> : <h1>🌙 (Moon)</h1> 
}

{
    status && <h1>Happy 😁</h1>
}
{
status ?? <h1>Sad 😕</h1>
}

{
status ?.map((ele)=>{
    return <h1>Hii</h1>
})
}
        </div>
    )
}

export default Conditional_Rendering