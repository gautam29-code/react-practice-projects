import { useDispatch, useSelector } from "react-redux";

function Counterapp() {
  const count = useSelector(state => state.counter.count);
  const username = useSelector(state => state.user.username);
  const isLoggedIn = useSelector(state => state.user.isLoggedIn);

  const dispatch = useDispatch();

  return (
    <div className="container mt-4 text-center">
      <h2>Count: {count}</h2>

      <button
        className="btn btn-dark me-2"
        onClick={() => dispatch({ type: "inc" })}
      >
        +
      </button>

      <button
        className="btn btn-warning me-2"
        onClick={() => dispatch({ type: "dec" })}
      >
        -
      </button>

      <button
        className="btn btn-danger"
        onClick={() => dispatch({ type: "reset" })}
      >
        Reset
      </button>

      <hr />

      <h4>User Status</h4>
      {isLoggedIn ? (
        <>
          <p>Welcome, <b>{username}</b></p>
          <button
            className="btn btn-secondary"
            onClick={() => dispatch({ type: "logout" })}
          >
            Logout
          </button>
        </>
      ) : (
        <button
          className="btn btn-success"
          onClick={() =>
            dispatch({ type: "login", payload: "Gautam" })
          }
        >
          Login
        </button>
      )}
    </div>
  );
}

export default Counterapp;
