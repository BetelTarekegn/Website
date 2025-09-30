import { useState } from "react"
function UpdateFunction(){
const [count,setCount]=useState(0);

const Increment=()=>{
    setCount(c=>c+1);
    setCount(c=>c+1);
    setCount(c=>c+1);
}

const Reset=()=>{
    setCount(count=>count=0);
}

const Decrement=()=>{
    setCount(count=>count-1);
    setCount(count=>count-1);
}

return (
    <div>
    <p>{count}</p>
    <br></br>

    <button onClike={Increment}>Increment</button>
    <button onClike={Reset}>Reset</button>
    <button onClike={Decrement}>Decrement</button>

</div>
)
    
}
export default UpdateFunction