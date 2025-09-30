import { useState } from "react";
import { Logo } from "./Logo";
import { Form } from "./Form";
import { Item } from "./Item";
import { PackingList } from "./PackingList";
import { Stats } from "./Stats";


export default function ProjectOfLacture6(){
    const[item,setItem]=useState([]);
    function handleItem(items){
        setItem((item)=>[...item,item]);
    }
    
    function handledDeletedItem(id){
        setItem(item=>item.filter(items.id!==id))

    }
    function handledDelete(){
        const clearList=window.confirm("Are you shur deleted a list");
        if(clearList)return setItem([]);
    }

    return(
        <div>
            <Logo />
            <Form onAddItems={handleItem}/>
            <Item/>
            <PackingList item={item} onDeleteItem={handledDeletedItem} onClearList={handledDelete}/>
            <Stats item={item} />
        </div>
    )
}
