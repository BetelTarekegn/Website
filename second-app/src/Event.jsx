function Event(){
    const shoot=(a)=>console.log("Hi Every One");
    const handleEvent=(e)=>console.log(e.type);
    const handleEvent2=(e)=>console.log(e.target.textContent="Ouch!");    
 return(
    <div> 
      <button onClike={()=>shoot("bro")}>Clike Me</button>
      <button onClike={(e)=>handleEvent(e)}>Click Me</button>
      <button onDobleClike={(e)=>handleEvent2(e)}>Clike Me</button>

      </div>
     
 )
}
export default Event