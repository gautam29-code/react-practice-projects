import Usecounter from "./component/Usecounter";

function App(){
  let{count,increment,decrement}=Usecounter(1)

  return(<>
  <button className="btn btn-warning" onClick={increment}>+</button> <span>{count}</span> <button className="btn btn-warning" onClick={decrement}>-</button>
  </>)
}export default App;