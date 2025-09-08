import { useState } from "react";
function Show() {
  const [showText, setShowText] = useState(true);

  const handleClick = () => {
    setShowText(!showText);
  };

  return (
    <div className="App">
      <h3>
        <u>TASK - 3</u>
      </h3>
      <button onClick={handleClick}>show / hide</button>
      {showText && <h2>Hello, I am Learning React.js</h2>}
    </div>
  );
}

export default Show;
