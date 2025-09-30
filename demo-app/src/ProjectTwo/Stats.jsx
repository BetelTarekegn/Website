export function Stats(item) {
    if (!item.length) return <p className="start"><em>
        Starting adding some items to your packing lists</em></p>;
    const numItem = item.length;
    const numPacked = item.filter(() => item.packed.length);
    const percentage = Math.round(numPacked / numItem * 100);
    return <div className="state">
        {percentage === 100 ? "You Got Everything! Ready to go" : `<footer>You have ${numItem} items on your list, and you alrady packed ${numItem}(${percentage}%)</footer>`}

    </div>;
}
