import Card from "./Card"

const PropsTask = ()=>{
const data = [
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },
{ fullname: "Jonathan West", userName: "@jonathan_west", about:" Lore unde iami molndae neque aut illo eligendi dolor soluta ipsam pariatur quod porro distinctio.", img:"", post:"629", following:"201", followers:"124k" },

];
console.log(data)
    return (
        <div className="cards-container">
            {/* <h1>Props Task</h1> */
            
            data.map((user)=>{
                return <Card name ={user}></Card>
            })
            }
         
           
        </div>
    )
}

export default PropsTask