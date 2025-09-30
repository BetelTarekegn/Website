import PropeTypes from 'prop-types';
function Poroprties(props){
    return(
        <div>
            <p>Name:{props.name}</p>
            <p>Age:{props.age}</p>
            <p>Student:{props.isStudent ? "yes":"No"}</p>
        </div>
        
    )
}
      
Poroprties.proptypes={
    name:PropeTypes.string,
    age:PropeTypes.number,
    isStudent:PropeTypes.string
}
/**Poroprties.defaultProps={
    name="Guest",
    age=0,
    isStudent=false,
}*/
export default Poroprties