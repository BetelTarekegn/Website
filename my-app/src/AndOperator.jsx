function AndOperator(props){
    const car=props.cars;
    return(
        <div>
            <h1>Garage</h1>
       
       {car.length >0 &&<h1>In The Garage They Have {car.length} Cars </h1>}
        </div>
        
    )
}
export default AndOperator