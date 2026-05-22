import { useState } from "react";
import Cleanup from "./component/Cleanup";

function App() {
  let [toggle, settoggle] = useState(false);

  function handleToggle() {
    settoggle(prev => !prev);
  }

  return (
    <>
      <button className="btn btn-warning" onClick={handleToggle}>
        Toggle
      </button>

      {toggle && <Cleanup />}
    </>
  );
}

export default App;
