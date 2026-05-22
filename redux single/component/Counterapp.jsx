import { useDispatch, useSelector } from "react-redux";

function Counterapp() {
  const count = useSelector(state => state.count);
  const dispatch = useDispatch();

  return (
    <div className="container-fluid mt-2">
      <div className="row">
        <div className="col-md-6 mx-auto">
          <div className="card text-center">
            <div className="card-header">
              <h3>Counter using Redux</h3>
            </div>

            <div className="card-body">
              <h2>Count: {count}</h2>

              <button
                className="btn btn-dark me-3"
                onClick={() => dispatch({ type: "inc" })}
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
  );
}

export default Counterapp;
