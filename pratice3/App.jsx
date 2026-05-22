import { useState } from "react";
import Ref from "./Usref";

function App(){
  let[name,setname]=useState("")

  function handle(e){
    setname(e.target.value)
  }
  function handlesubmit(e){
    e.preventDefault()
    console.log(name)
  }
  return(<>
  <form onSubmit={handlesubmit}>

    <input type="text" 
    value={name}
    onChange={handle} />
    <button type="submit">submit</button>
  </form>
  <Ref/>
  </>)
}export default App;