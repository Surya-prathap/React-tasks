import { useState } from "react";

function Count() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div className="App">
      <h3>
        <u>TASK - 1</u>
      </h3>
      <button onClick={increment}> increase by 1</button>
      <h1>{count}</h1>
    </div>
  );
}

export default Count;
