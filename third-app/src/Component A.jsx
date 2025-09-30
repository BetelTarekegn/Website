import { useState, createContext } from "react"
import ComponentB from "./Component B"
export const myContext=createContext();
function ComponentA(){
const[user,setUser]=useState("Betel");


    return(
        <div className="box">
            <h1>Component A</h1>
            <h2>Hello:{user}</h2>
            
            <myContext.Provider value={user}>
            <ComponentB />
            </myContext.Provider>
        </div>
    )
}
export default ComponentA