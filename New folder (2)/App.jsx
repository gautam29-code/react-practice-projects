import { useState } from "react";
import Child from "./component/Child";

function App() {
  let[count,setcount]=useState(0);
  let[name,setname]=useState("abhi")

  console.log("parent is rending")

  return (
    <>
   <button className="btn btn-warning" onClick={()=>setcount(count+1)}>count:{count}</button>
   <button className="btn btn-warning" onClick={()=>setname("Bunty maghia")}>name</button>
   <Child name={name}/>



    </>
  );
}

export default App;
