import React from "react";
function Button({children,handle}){
    console.log("button render",children)

    return(<>
    <button className="btn btn-warning" onClick={handle} >{children}</button>
    
    </>)
}export default React.memo(Button);