import {useState} from "./react";
function Lacture6Excericise(){
    const[step,setStep]=useState(0);
    const[count,setCount]=useState(0);
    const step1=step+step;
    const step2=step-step;
    function handlreSteps(){
        setStep=step+1;
    }

    function handlreSteps1(){
        setStep=step-1;
    }
    function handlerCount(){
        setCount=(a)=>({step1}+"Today is"+new Date());
    }
    function handlerCount1(){
        setCount=(a)=>({step2}+"Today is"+new Date());
    }
    return(
        <div>
        <button onClick={handlreSteps}>+</button>Setps: <button onClick={handlreSteps1}>-</button>
        <button onClick={handlerCount}>+</button>Count: <button onClick={handlerCount1}>-</button>
        
        </div>
    )
}