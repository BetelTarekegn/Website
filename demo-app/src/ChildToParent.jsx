import { useState } from "react";
function ChildToParent(){
    const[student,setSetudent]=useState({name:"",age:""});
    
   const updateStudent=(pev)=>setSetudent({...pev,[key]:value});
    
    return<div>
        <p>MyName Is {student.name}</p>
        <p>I am {student.age} Year old</p>
        <Child SetChange={updateStudent} />
    </div>

}
export default ChildToParent;
function Child(updateStudent){
    function handeledUpdated(e){
        const{name,age}=e.targat;
        updateStudent(name,age);
    }
   return <><input type="text" name="name" placeholder="Enter Name" onChange={handeledUpdated}></input>
<input type="text" name="age" placeholder="Enter Age" onChange={handeledUpdated}></input></>

}