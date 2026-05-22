import React from "react"
function Child({name}){
    console.log("child id rendering")
    return(<>
    <h1>name:{name}</h1>


    </>)
}export default React.memo(Child)