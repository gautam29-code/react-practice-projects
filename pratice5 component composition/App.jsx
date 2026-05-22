import { useState } from "react";
import Card from "./component/Card";
import Profile from "./component/Profile";

function App() {
  let[name,setname]=useState("gautam")
  return (<>
 <Card>
  <Profile name={name}/>
 </Card>


  
  </>)
}export default App;

