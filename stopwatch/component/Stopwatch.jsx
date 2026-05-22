import { useState, useRef } from "react";

function Stopwatch() {
  const [time, setTime] = useState(15); 
  const intervalRef = useRef(null);

  function start() {
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      setTime(prev => prev - 1);
    }, 1000);
  }

  function stop() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  function reset() {
    stop();
    setTime(0);
  }

  return (
    <>
      <div className="container-fluid mt-5">
        <div className="row">
          <div className="col-md-4 m-auto">
            <div className="card shadow text-center">
              
              <div className="card-header">
                <h3>⏱ Stopwatch</h3>
              </div>

              <div className="card-body">
                <h1 className="mb-4">{time} sec</h1>

                <button className="btn btn-success me-2" onClick={start}>
                  Start
                </button>

                <button className="btn btn-warning me-2" onClick={stop}>
                  Stop
                </button>

                <button className="btn btn-danger" onClick={reset}>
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

export default Stopwatch;
