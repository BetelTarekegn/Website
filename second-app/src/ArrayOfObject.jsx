import { useState } from "react";
import UserState from "./UserState";
function ArrayOfObject(){
 
    const[cars,setCars]=UseState([]);
    const[carYear,setCarYear]=useState(new Date().getFullYear());
    const[carMark,setCarMark]=useState("");
    const[carModel,setCarModel]=useState("");
    function handelAddCars(){
        const newCars={year:carYear,
                      Mark:carMark,
                      Model:carModel
        }
        setCars(cars=>[...cars,newCars]);
        setCarMark("");
        setCarModel(" ");
        setCarYear(new Date().getFullYear());


    }
    function handelChangeYear(event){
        setCarYear(event.target.value)
    }
    function handelChangeMark(event){
        setCarMark(event.target.value)
    }
    
    function handelChangeModel(event){
        setCarModel(event.target.value)
    }
    return(
        <div>
            <ul>
               {cars.map((car,index)=>
               <li key={index}>
                   {car.year}{car.Mark}{car.Model}
               </li>)} 
            </ul>
            <input type="number" onChange={handelChangeYear} ></input>
            <input type="text" onChange={handelChangeMark} placeholder="Enter Your Mark"></input>
            <input type="text" onChange={handelChangeModel} placeholder="Enter Your Model"></input>
            <button onClick={ handelAddCars}>Add Car</button>
        </div>
    )

}
export default ArrayOfObject
