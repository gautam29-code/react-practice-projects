import { useSelector, useDispatch } from "react-redux";
import { increment } from "./counterSlice";

function Counterapp() {
  const count = useSelector(state => state.counter.count);
  const dispatch = useDispatch();

  return (
    <>
      <div className="container-fluid mt-4">
        <div className="row">
          <div className="col-md-4 mx-auto">
            <div className="card text-center">
              <div className="card-header">
                Counter using Redux Toolkit
              </div>
              <div className="card-body">
                <h1>{count}</h1>

                <button
                  className="btn btn-dark"
                  onClick={() => dispatch(increment())}
                >
                  Increment
                </button>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Counterapp;
