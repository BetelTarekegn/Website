import { useState,useEffect } from "react";
function MyComponent(){
    const [width,setWidth]=useState(window.innerWidth)
    const [height,setHeight]=useState(window.innerHeight)
    useEffect(()=>{window.addEventListener("resize",handlerresize);
        console.log("Event Is Occured")
        return()=>{window.removeEventListener("resize",handlerresize);
        console.log("Event Is Removed");
    }
    },[])
    useEffect(()=>{document.title="Size:${width}x${height}"},[width,height])

    
    function handlerresize(){
        setHeight(window.innerHeight)
        setWidth(window.innerWidth)
    }
    
    return(
        <di>
            <p>Window Width:{width}px</p>
            <p>Window Height:{height}px</p>
        </di>
    )

}
export default MyComponent