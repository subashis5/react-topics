import User from "./User"

const Props_WIth_Conditional = ()=>{
    const obj =[
        {
            userName:"Subashis",
            userAge:20,
            userAddress:"Odisha",
            Bike:null,
            video:"https://sxcontent9668.azureedge.us/cms-assets/assets/20260522_Starship_Flight12_web1080_v2_4755b2a6e3.mp4"
        },
               {
            userName:"Subashis",
            userAge:20,
            userAddress:"Odisha",
            Bike:"https://imgs.search.brave.com/Kai_j7ZuHPdvpzuk8qK6fX-4k2Hq5lO7Hlt_ZKelcRQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2JjLzc0/L2RmL2JjNzRkZmEz/MzBiMWU1MzZkMGRi/NDc5YWYzYTc4ZTc1/LmpwZw"
        }
    ]
return(
    <div>
{
    obj.map((ele)=>{
        return(
            <User data={ele}></User>
        )
    })
}
    </div>
)
}

export default Props_WIth_Conditional