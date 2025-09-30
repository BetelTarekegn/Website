import { useState} from "react";
function Object(){
    const [car,setCar]=useState({year:2024,mark:"ford",model:"Mustang"})
    function handleYear(event){
        setCar(car=>({...car,year:event.target.value}))
    }
    function handleMark(event){
        setCar(car=>({...car,mark:event.target.value}))
    }
    function handleModel(event){
        setCar(car=>({...car,model:event.target.value}))
    }

    return(
        <div>
            <h1>Your Favorite Car:{car.year} {car.mark} {car.model}</h1>
            <input type="number" value={car.year} onChange={handleYear}></input>
            <input type="text" value={car.mark} onChange={handleMark}></input>
            <input type="text" value={car.model} onChange={handleModel}></input>
            
        </div>
    )

}
export default Object