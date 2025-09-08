import { useState } from "react";
function Counter() {
  const [num, setNum] = useState(0);

  const increment = () => {
    setNum(num + 1);
  };

  const decrement = () => {
    setNum(num - 1);
  };

  const setToZero = () => {
    setNum(0);
  };

  return (
    <div className="App">
      <h3>
        <u>TASK - 5</u>
      </h3>
      <h2>{num}</h2>
      <button onClick={increment}>Increase</button>
      <button onClick={decrement}>Decrease</button>
      <button onClick={setToZero}>Set to Zero</button>
    </div>
  );
}

export default Counter;
