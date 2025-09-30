import { useState } from "react"
function Counter(){
const [count,setCount]=useState(0);

const Increment=()=>{
    setCount(count+1);
}

const Reset=()=>{
    setCount(count);
}

const Decrement=()=>{
    setCount(count+1);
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
export default Counter