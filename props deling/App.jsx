import Home from "./component/Home";

// let studentname="gautam"
// let stundentage=21

let studetdetails={
  id:101,
  name:"gautam",
  phno:"7606935231",
  adress:"patuli"
}
function App() {
  return (
    <>
   {/* <Home sname={studentname} sage={stundentage}/> */}
   <Home sdetail={studetdetails}/>
    </>
  );
}

export default App;
