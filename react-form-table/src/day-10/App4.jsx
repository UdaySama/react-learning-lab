import { useEffect, useRef, useState } from "react";

function App4() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef(null);

  useEffect(() => {
    prevCountRef.current = count;
  }, [count]);
  return (
    <div>
      <hr />
      APP 4 | Day 10
      <h2>Previous Value Tracker</h2>
      <hr />
      <br />
      <br />
      <br />
      <p>Current Count: {count}</p>
      <p>Previous Count: {prevCountRef.current ?? "Not yet"}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  );
}

export default App4;
