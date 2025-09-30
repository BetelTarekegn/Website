import { useState } from 'react'

function UserState(){
    
    const [name,setName]=useState("Betel");
    const [age,setAge]=useState(0);
    const [IsEmployed,setIsEmployed]=useState(false);

 return (
    <div>
        <h1>My Name Is: {name} Tarekegn</h1>
        <button onClickCapture={()=>setName("Mitin")}>User Name</button>
        <h1>I am:{age} Years Old</h1>
        <button onClickCapture={()=>setAge(age+1)}>Incremented Age</button>
        <h1>{name} Is Employed: {IsEmployed}</h1>
        <button onClickCapture={()=>setIsEmployed(true)?"Yes":"No"}>Empolyer</button>
    </div>
  
 )
}
export default UserState