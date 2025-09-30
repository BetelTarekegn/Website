import { useState } from "react"
function ColorPiker(){
   const [color,setColor]=useState("blue");
   function colorHandler(event){
    setColor(event.target.value)
   }
    return(
        <div className="color1">
            <h1>Color Piker</h1>
            <div className="color2" style={{background:{color}}}>
                <p>Set A Color:{color}</p>
            </div>
            <label>Selected Color</label>
            <input type="color" value={color} onChange={colorHandler}></input>

        </div>
    )
}
export default ColorPiker