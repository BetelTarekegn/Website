import { useState } from "react";
function RangeExampe(){
    const [step,setStep]=useState("");
    return<div>
        <input type="range" min="0" max="10" value={step} onChange={(e)=>setStep(Number(e.target.value))}/>
        <p>Step:{step}</p>
        <button onClick={step--}>-</button>
        <input type="text" value={step} onChange={(e)=>setStep(Number(e.target.value))}></input>
        <button onClick={step++}>+</button>
    </div>
}