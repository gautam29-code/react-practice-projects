import { useEffect, useState } from "react";

function Nav(){
  let[count,setcount]=useState(0);
  useEffect(()=>{
    console.log("use effect without arrgument")
  })
  useEffect(()=>{
    console.log("use effect with dependency empty array")
  },[])
  useEffect(()=>{
    console.log("use effect with dependency state  array")
  },[count])


  console.log("something happen") 
  return(<>
  <h1>gautam</h1>
  <button className="btn btn-primary" onClick={()=>setcount(count+1)}>{count}</button>
  </>)
}export default Nav;



