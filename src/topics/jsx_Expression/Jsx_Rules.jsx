const Jsx_Rules = ()=>{
    // we can create all the js code
    let demo = "variable"

    let theme = true

    const arr = ["Subashis","Chinu","Mohan","Debashish"]

    return (
      <div>
        // Jsx expression
        // we can access the js but we can't create the js 

        // Rules
        // 1. We can't declare js variable but we can access it
        // let remo = "hii"

        // 2. we can't use conditional statments like if,if-else,else-if,switch bcz in condition there is {} symbol which in condition it is block for jsx syntax there we declare this {} to access the value so jsx will confuse.

        //3. we can reinitialized the variable 

        //4. We can't use loops like for,while,do-while,for-in,for-of (We use here map bcz map is an higher order function where these other loops have own block tahts why )
        


        {/* demo = "re change the value" */}
              <button>{theme?"Light":"Dark"}</button>

              <ol>
                {
                    arr.map((ele)=>{
                        return <li>{ele}</li>
})
                }
              </ol>

    </div>

    )
}

export default Jsx_Rules