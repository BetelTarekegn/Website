import Card from './Card.jsx';
import Button from './Button/Button.jsx';
import InternalStyle from './InternalStyles.jsx';
import Poroprties from './Poroprties.jsx'
import ConditionalReander from './ConditionalReander.jsx';
import AndOperator from './AndOperator.jsx';
function App(){
  const StudentAge=30;
  const car=["Ford","firary","toyota","Lamberginy"]
  return(
    
    <div>
      <Card />
      <Button />
      <InternalStyle />
      <Poroprties name="Betel Tarekegn" age={StudentAge} isStudent={true} />
      <Poroprties />
      <ConditionalReander  isRender={true} name="Betel"/>
      <AndOperator cars={car}/>
      <Event />
    </div>
    
  );
}
export default App;