import { useState } from "react";

export function Child({ sendData }) {
  const [info, setInfo] = useState("");

  function handleChange(e) {
    setInfo(e.target.value);
  }

  function handleClick() {
    sendData(info);      // send to parent ONLY when button clicked
  }

  return (
    <div className="container-fluid mt-3">
      <div className="row">
        <div className="col-4 m-auto">
          <div className="card">
            <div className="card-header">
              <h5>Child Component</h5>
            </div>
            <div className="card-body">
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Type something..."
                value={info}
                onChange={handleChange}
              />
              <button className="btn btn-primary" onClick={handleClick}>
                Send to Parent
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
