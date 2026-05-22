import { useState } from "react";

function Form() {
  const [urn, seturn] = useState("");
  let[pass,setpass]=usestate("");

  function handleChange(event) {
    seturn(event.target.value);
  }

  return (
    <>
      <section className="container mt-4">
        <div className="row">
          <div className="col-3 m-auto">
            <div className="card">
              <div className="card-body text-center">
                <input
                  type="text"
                  className="form-control bg-primary text-white"
                  placeholder="Enter your name"
                  value={urn}
                  onChange={handleChange}
                />
              </div>

              <div className="text-center fw-bold mt-2">
                {urn}
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Form;
