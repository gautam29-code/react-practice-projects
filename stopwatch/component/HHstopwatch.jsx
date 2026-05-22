import { useState, useRef } from "react";

function Hhstopwatch() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  function start() {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  }

  function stop() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  function reset() {
    stop();
    setSeconds(0);
  }

  // ⏱ Time Conversion
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  // Formatting (00:00:00)
  const format = (time) => String(time).padStart(2, "0");

  return (
    <>
      <div className="container-fluid mt-5">
        <div className="row">
          <div className="col-md-4 mx-auto">
            <div className="card shadow-lg text-center">

              <div className="card-header">
                <h3>⏱ Stopwatch</h3>
              </div>

              <div className="card-body">
                <h1 className="mb-4">
                  {format(hrs)}:{format(mins)}:{format(secs)}
                </h1>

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

export default Hhstopwatch;
