function ConditionalReander(props){
    if(isRender){
        return <h1 className="demo1">Welcame {props.name} in Our Section</h1>

    }
    else{
        return <h1 className="demo2">Pleass Login Again Or TryAgain</h1>
    }
}
export default ConditionalReander
//Instied of if else we use ternery operator
//example:return ({props.isRender}? <h1>Welcame {props.name} in Our Section</h1>:<h1>Pleass Login Again Or TryAgain</h1>)
