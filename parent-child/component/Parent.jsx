import { useState } from "react";
import { Child } from "./Children";


 export function Parent() {
  const [parentInput, setParentInput] = useState("");
  const [childInput, setChildInput] = useState("");

  return (
    <div className="container mt-4 p-4 border rounded">
      <h3 className="mb-3">Parent Component</h3>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Type here in Parent..."
        value={parentInput}
        onChange={(e) => setParentInput(e.target.value)}
      />

      <p><strong>Child says:</strong> {childInput}</p>

      <Child    
        parentData={parentInput}           
        sendToParent={setChildInput}   />

{/* 
      <Child 
        parentData={parentInput}           // send parent input to child
        sendToParent={setChildInput}       // child updates parent state
      /> */}
    </div>
  );
}
