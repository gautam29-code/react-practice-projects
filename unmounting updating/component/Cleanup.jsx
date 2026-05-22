import { useEffect, useState } from "react";

function Cleanup() {
  let [count, setcount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setcount(prev => prev + 1);
    }, 1000);


    return () => {
      clearInterval(timer);
      console.log("Interval cleared");
    };
  }, []);

  return (
    <>
      <h1>count: {count}</h1>
    </>
  );
}

export default Cleanup;
