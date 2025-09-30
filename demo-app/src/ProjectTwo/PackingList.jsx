import { useState } from "react";
import { Item } from "./Item";

export function PackingList({ item, onDeleteItem, onClearList }) {
    const [sort, setSort] = useState("input");

    return;
    <div>
        {item.map((item) => <Item x={item} key={item.id} />)}
        <div>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="input">Sort by input order</option>
                <option value="descriptio">Sort by desciption</option>
                <option value="packed">Sort by packed status</option>
            </select>
            <button onClick={onClearList}>Click List</button>
        </div>

    </div>;

}
