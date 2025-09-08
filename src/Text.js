import { useState } from "react";
function Text() {
  const [text, setText] = useState("");

  const handleInput = (e) => {
    setText(e.target.value);
  };

  return (
    <div className="App">
      <h3>
        <u>TASK - 2</u>
      </h3>
      <input
        type="text"
        placeholder="Enter something..."
        onChange={(e) => handleInput(e)}
      />
      <h3> Your Text : {text}</h3>
    </div>
  );
}

export default Text;
