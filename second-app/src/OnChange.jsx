import {useState} from 'react'
function OnChange(){
const [name,setName]=useState("Enter Your Name");
const [Quantity,setQuantity]=useState(1);
const [Comment,setComment]=useState("");
const [Course,setCourse]=useState("Programing Section");
const [Gender,setGender]=useState("");

const changed1=(event)=>{
    setName(event.target.value)
}
const changed2=(event)=>{
    setQuantity(event.target.value)
}
const changed3=(event)=>{
    setComment(event.target.value)
}
const changed4=(event)=>{
    setCourse(event.target.value)
}
const changed5=(event)=>{
    setGender(event.target.value)
}

return
    <div>
     <input value={name} onChange={changed1}></input>
    <h1>Name:{name}</h1>
    <input value={Quantity} onChange={changed2}></input>
    <h1>Quantity:{Quantity}</h1>
    <input value={Comment} onChange={changed3} type='textarea'></input>
    <h1>Comment:{Comment}</h1>
   <select onChange={changed4} value={Course}>
    <optgroup label='Programing Section'>  
    <option value="JavaScript">JavaScript</option>
    <option value="HTML">HTML</option>
    <option value="CSS">CSS</option>
    <option value="React">React</option>
    </optgroup>
    <optgroup label='Others'>
        <option value="Database">Database</option>
        <option value="Global">Global</option>
        <option value="History">History</option>
        <option value="RTIS">RTIS</option>
    </optgroup>

   </select>
   <h1>Course:{Course}</h1>
  
   <input type='radio' value="Female" checked={Gender=="Female" }onChange={changed5}></input>Female
   <input type='radio' value="male" checked={Gender=="male" }onChange={changed5}></input>Male
   <h1>Female:{Gender}</h1>
   <h1>Male:{Gender}</h1>
   

    </div>
   

}
export default OnChange