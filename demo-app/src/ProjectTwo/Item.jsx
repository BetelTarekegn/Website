export function Item({ item, onDeleteItem }) {

    return <div>
        <p></p>
        <li><span style={item.packed ? { textDecoration: "Line_through" } : {}}>{item.discription} {item.quantity}</span></li>
        <button onClick={() => onDeleteItem(item.id)}>X</button>
    </div>;
}
