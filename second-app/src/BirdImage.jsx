function BirdImage(){
const birdImage='./src/assets/bird1.png';
const handle_event=(e)=>console.log(e.target.style.desply="none");
return(
    <img onClick={(e)=>handle_event(e)} src={birdImage}></img>
)
}
export default BirdImage