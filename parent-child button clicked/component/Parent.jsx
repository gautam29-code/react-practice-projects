
import { useState } from "react";
import { Child } from "./Children";

export function Parent() {
  const [dataFromChild, setDataFromChild] = useState("");

  // This will be called by Child on button click
  function handleReceive(data) {
    setDataFromChild(data);
  }

  return (
    <>
      <section className="container-fluid mt-4">
        {/* Parent display area */}
        <div className="row">
          <div className="col-4 m-auto">
            <div className="card">
              <div className="card-header">
                <h5>Parent Component</h5>
              </div>
              <div className="card-body">
                <p><b>Data from Child:</b></p>
                <h3>{dataFromChild || "No data yet"}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Child Component */}
        <Child sendData={handleReceive} />
      </section>
    </>
  );
}
