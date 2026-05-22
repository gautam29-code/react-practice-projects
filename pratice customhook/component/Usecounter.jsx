import { useState } from "react";

function Usecounter(initialvalue=0){
    let[count,setcount]=useState(initialvalue)

    function increment(){
        setcount(prev=>prev+1)
    }
    function decrement(){
        setcount(prev=>prev-1)
    }
    return{count,increment,decrement}
}export default Usecounter;