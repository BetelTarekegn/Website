function List(){
const frutis=[{id:1,name:"Banana",num:20},{id:2,name:"Apple",num:30},{id:3,name:"Strobery",num:90},{id:4,name:"Orange",num:50},{id:5,name:"pinaple",num:60}];
const listItem=frutis.map(fruite=><li key={fruite.id}>fruite.name</li>)
//Sort in alpabetic sort by defult used compare function is optional 
//this mean Sort() this is sort by default
//Sort in Numerical is used a compare function 
//eg:Sort((a,b)=>a-b) in assending order
//eg:Sort((a,b)=>b-a) in dessending order
//
//Filter example
const lowNum=frutis.filter(fruite=>fruite.num<60)
const lowNumFruits=lowNum.map(lowNums=><li>{lowNums.name}+"  "+{lowNums.num}</li>)
return(
    <div>
    <ol>listItem</ol>
    <ul>lowNumFruits</ul>
    </div>
   
)
}
export  default List
//Key is used to assign a uniqe Id for each of an item