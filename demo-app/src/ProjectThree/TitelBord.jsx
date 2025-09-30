import { useState } from "react"

const message=[{
    titel:"Where are these chairs assembled",
    text:"Lorem ipsum dolor sit amet constecteur, adipisicing elit."
},
{
    titel:"How long do i have to return my chair?",
    text:"Paritatur recusandae dignissimos voluptas unde optio"
},
{
    titel:"Do You ship to countries outside the EU?",
    text:"Excepturi velit laborum, perspiciatis nemo perferendis "
}]
function Description({data}){
return <div className="data">
    {data.map((el,i)=><DescriptionMessage titel={el.titel} text={el.text} num={i} key={el.titel}/>)}
    <DescriptionMessage titel="Text 1"  num={i} key="Test 1">
        <p>Allow React Developers To:</p>
        <ul><li>Break Up UI in to a Components</li>
        <li>Make component Reusability</li>
        <li>Place State Efficiently</li></ul>
</DescriptionMessage>
</div>

}
export default Description;

function DescriptionMessage({num,titel,text}){
    const [isOpen,setIsOpen]=useState(false);
    function handledChanged(){
        setIsOpen(isOpen=>!isOpen)
    }
    return<div onClick={handledChanged}>
        <p className="num">{num>10?`0${num+1}`:`${num+1}`}</p>
        <p className="titel">{titel}</p>
        <p className="icon">{isOpen?"-":"+"}</p>

       {isOpen&& <div className="text">{text}</div>}
    </div>
}