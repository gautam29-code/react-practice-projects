import { useMemo, useState } from "react";

function App() {
  const [count1, setcount1] = useState(0);
  const [count2, setcount2] = useState(10);

  function incrementcounter1() {
    setcount1(prev => prev + 1);
  }

  function incrementcounter2() {
    setcount2(prev => prev + 10);
  }

  // 🔥 Expensive calculation
  const isEven = useMemo(() => {
    console.log("Heavy calculation running...");

    let i = 0;
    while (i < 1_000_000_000) {
      i++;
    }

    return count1 % 2 === 0;
  }, [count1]); // 👈 only runs when count1 changes

  return (
    <>
      <h4>Counter-1</h4>
      <button
        className="btn btn-warning mb-2"
        onClick={incrementcounter1}
      >
        Increment {count1}
      </button>

      <p>{isEven ? "Even Number" : "Odd Number"}</p>

      <hr />

      <h4>Counter-2</h4>
      <button
        className="btn btn-warning"
        onClick={incrementcounter2}
      >
        Increment {count2}
      </button>
    </>
  );
}

export default App;