import { useCallback, useState } from "react";
import Display from "./component/Display";
import Button from "./component/Button";

function App() {
  let[age,setage]=useState(23);
  let[salary,setsalary]=useState(10000);
  console.log("parent render")

  let handleincage=useCallback(()=>{
    setage(age+1)
  },[age])

  let handleincsalary=useCallback(()=>{
    setsalary(salary+1000)
  },[salary])

  return (
    <>
    <Display content="age" val={age} />
    <Button handle={handleincage}>changeage</Button>

    <Display content="salary" val={salary}/>
    <Button handle={handleincsalary}>changesalary</Button>

    </>
  );
}

export default App;
