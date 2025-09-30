import { useState } from "react";
function Array(){
const [foods,setFoods]=useState(["Pasta","Macarony","rize"]);
const myFoods=foods.map((food,index)=><li key={index}>{food}</li>)
function handelerAddFoods(){
    const newFood=document.getElementById("demo").value;
    document.getElementById.value="";
    setFoods(f=>({...f,newFood}))
}
function handelerRemoveFoods(){

}
return(
    <div>
        <ul>
         {myFoods}
        </ul>
        <input type="text" placeholder="Enter Food Name" id="demo"></input>
        <button onClick={handelerAddFoods}>Clike Me</button>
    </div>
)
}
export default Array