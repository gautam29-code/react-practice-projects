import { useState } from "react";
import Child from "./Chid";
import Butto from "./button";
import Chilrenp from "./component/Childrenprop";

function App(){
  let[count,setcount]=useState(0)

  function inc(){
    console.log("hello")
  }
  function dec(){
    console.log("hy")
  }

  return(<>
  <Child count={count} oninc={handleclick}/>
  <Butto/>
  <Chilrenp clickfn={inc}>click</Chilrenp>
  <Chilrenp pass={dec}>pass</Chilrenp>
  </>)
}export default App;