import React from "react";
function Display({content,val}){
    console.log("content render",content)
    
    return(<>
    <h1>{content}:{val}</h1>
    </>)
}export default React.memo(Display);