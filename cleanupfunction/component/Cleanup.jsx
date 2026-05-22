// import { useEffect, useState } from "react";

// function Cleanup() {
//   let [count, setcount] = useState(0);
//   let[isrunning,setrunning]=useState(false)

//   useEffect(() => {
//     if(!isrunning) return 
//     const timer = setInterval(() => {
//       setcount(prev => prev + 1);
//     }, 1000);


//     return () => {
//       clearInterval(timer);
//       console.log("Interval cleared");
//     };
//   }, [isrunning]);

//   // function reset(){
//   //   setcount(0)
//   //   setrunning(false)
//   // }
  

//   return (
//     <>
//       <h1>{formatwatch()}</h1>
//       <h1>count: {count}</h1>
//       <button className="btn btn-warning" onClick={()=>setrunning(true)}>start</button>
//       <button className="btn btn-warning" onClick={()=>setrunning(false)}>stop</button>
//       {/* <button className="btn btn-warning" onClick={reset}>reset</button> */}
//       <button className="btn btn-warning" onClick={()=>setcount(0)}>reset</button>
//     </>
//   );
// }

// export default Cleanup;



import { useEffect, useState } from "react";

function Cleanup() {
  const [time, setTime] = useState(0); // milliseconds
  const [isRunning, setRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTime(prev => prev + 10); // 10 ms
    }, 10);

    return () => {
      clearInterval(timer);
      console.log("Interval cleared");
    };
  }, [isRunning]);

  function reset() {
    setTime(0);
    setRunning(false);
  }

  function formatWatch() {
    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    const hh = hours < 10 ? `0${hours}` : hours;
    const mm = minutes < 10 ? `0${minutes}` : minutes;
    const ss = seconds < 10 ? `0${seconds}` : seconds;
    const ms = milliseconds < 10 ? `0${milliseconds}` : milliseconds;

    return `${hh}:${mm}:${ss}:${ms}`;
  }

  return (
    <>
      <h1>{formatWatch()}</h1>

      <button className="btn btn-warning me-2" onClick={() => setRunning(true)}>
        Start
      </button>

      <button className="btn btn-warning me-2" onClick={() => setRunning(false)}>
        Stop
      </button>

      <button className="btn btn-warning" onClick={reset}>
        Reset
      </button>
    </>
  );
}

export default Cleanup;
