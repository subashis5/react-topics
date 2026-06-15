const User = (props)=>{
const {data:{userName,userAge,userAddress,Bike,video}} = props
    return(
    <div>
       
        {
            Bike &&  <img src={Bike} alt=""  width={200}/>
        }
        {
            video && <video src={video}></video>
        }

     <h1>{userName}</h1>
     <h2>{userAge}</h2>
     <h3>{userAddress}</h3>
  
    

    </div>
    )
}

export default User