import { Children } from "react"

function TipCalculator(){
    const [bill,setBill]=useState("");
    const [percentage1,setPercentage1]=useState(0);
    const [percentage2,setPercentage2]=useState(0);
    const tip=(bill*(percentage1+percentage2)/2/100)

    function handleReset(){
        setBill("");
        setPercentage1(0);
        setPercentage2(0);
    }
    return<div>
        <BillInput bill={bill} onSetBill={setBill} />
        <SelectPercentage percentage={percentage1} onSelect={setPercentage1}>How did you like the service</SelectPercentage>
        <SelectPercentage percentage={percentage2} onSelect={setPercentage2}>How did your friend like the service</SelectPercentage>
        <OutPut bill={bill} tip={tip}></OutPut>
        <Reset onReset={handleReset}></Reset>
    </div>
}export default TipCalculator;
function BillInput({bill,onSetBill}){
    <div>
        <label>How Mach Was The Bill ?</label>
        <input type="text" placeholder="Bill value" value={bill} onChange={Number(e=>onSetBill(e.target.value))}></input>
    </div>
    

}
function SelectPercentage({Children,percentage,onSelect}){

    return<div>
        <label>{Children}</label>
        <select value={percentage} onChange={Number(e=>onSelect(e.target.value))}>
            <option value={0}>Dissatisfied (0%)</option>
            <option value={5}>It was okay (5%)</option>
            <option value={10}>It was good  (10%)</option>
            <option value={20}>Absolutely amazing (20%)</option>
        </select>
    </div>
    
}
function OutPut({bill,tip}){
    return<di>
        <h3>You pay {bill+tip}(${bill} +${tip} tip)</h3>
    </di>

}
function Reset({onReset}){
    return<div>
        <button type="reset" onClick={onReset}>Reset</button>
    </div>
}
