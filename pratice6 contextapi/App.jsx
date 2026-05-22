import { useState } from "react";
import User from "./component/context";
import Profile from "./component/Profile";
import Card from "./component/Card";

function App() {
  let[name,setname]=useState("gautam")
  let[theme,settheme]=useState("dark")

  return (<>
  <User.Provider value={{theme,settheme}}>
    <Card/>

  </User.Provider>
  <User.Provider value={name} >

    <Profile/>

  </User.Provider>
  
  
  </>)
}export default App;

