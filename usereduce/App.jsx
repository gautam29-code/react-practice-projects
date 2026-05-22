
import { useReducer, useState } from "react";
import reducer from "./component/Reducerfn";

function App() {
  const initialstate = { count: 0 };
  const [inp, setinp] = useState(0);
  const [state, dispatch] = useReducer(reducer, initialstate);

  return (
    <>
      <div className="container-fluid mt-2">
        <div className="row">
          <div className="col-md-6 mx-auto">
            <div className="card text-center">
              <div className="card-header">
                <h3>Counter using useReducer</h3>
              </div>

              <div className="card-body">
                <h2>Count: {state.count}</h2>

                <input
                  type="number"
                  className="form-control mb-3"
                  value={inp}
                  onChange={(e) => setinp(Number(e.target.value))}
                />

                <button
                  className="btn btn-dark me-3"
                  onClick={() => dispatch({ type: "inc", payload: inp })}
                >
                  Increment
                </button>

                <button
                  className="btn btn-warning me-3"
                  onClick={() => dispatch({ type: "dec" })}
                >
                  Decrement
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => dispatch({ type: "reset" })}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
