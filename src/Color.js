import { useState } from "react";
function Color() {
  const [color, setColor] = useState("red");

  const handleColor = () => {
    setColor(color === "red" ? "green" : "red");
  };

  return (
    <div className="App">
      <h3>
        <u>TASK - 4</u>
      </h3>
      <button onClick={handleColor}>change color</button>
      <h1 style={{ color: color }}>Hello, I am learning React.js</h1>
    </div>
  );
}

export default Color;
