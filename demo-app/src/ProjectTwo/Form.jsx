import { useState } from "react";

export function Form({ onAddItems }) {
    const [description, setDescription] = useState("");
    const [quantity, setQuantity] = useState(4);




    function handlerEvent(e) {
        e.preventDefault();
        if (!description) return;
        const newItem = { description, quantity, packed: false, id: Date.now() };
        onAddItems(newItem);
        console.log(newItem);

    }
    return <form onSubmit={handlerEvent}>
        <h3>What do you need for your trip?</h3>
        <select value={quantity} onChange={(e) => setQuantity(e.target.value)}>
            {Array.form({ length: 20 }, ((i) = i + 1).map((num) => <option value={num} key={num}>{num}</option>))}
        </select>
        <input type="text" placeholder="item..." value={description} onChange={(e) => setDescription(e.target.value)}></input>
        <button>ADD</button>
    </form>;
}
