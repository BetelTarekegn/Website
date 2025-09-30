import { useState } from "react"
const arryOfObject=[
    {
    id:1,
    Quation:"What Language React Based on?",
    answer:"JavaScript"
    },
    {
    id:2,
    Quation:"What are bulding block of React app?",
    answer:"Component"
    },
    {
    id:3,
    Quation:"What is the name of the syntax we use to describe a UI in react",
    answer:"JSX"
    },
    {
    id:1,
    Quation:"How to pass data from parent to child component?",
    answer:"Props"
    },
    {
    id:1,
    Quation:"How To give component Memory?",
    answer:"Use State Hocks"
    },
    {
    id:1,
    Quation:"What do we call an input element that is completly synchronised with state?",
    answer:"Controlled Element"
    }
    
]
function handledId(Id){
    setSelectedID(Id!==selectedID?Id:null);
}
function Flash_Card(){
    const [selectedID,setSelectedID]=useState(null);
    return<div>

        {Quation.map((que)=><div key={que.id} onClick={handledId(que.id)}><p>{que.id==selectedID?que.answer:que.Quation}</p></div>)}
    </div>

}
export default Flash_Card;