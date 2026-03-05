import React, { useState } from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");
  const [isError, setIsError] = useState(false);

  /* You will need some function to handle the key pressed and button events */
function onA(event) {
  setA(event.target.value);
}

function onB(event) {
  setB(event.target.value);
}

function onCompute() {
  const numA = Number(a);
  const numB = Number(b);

  if (isNaN(numA) || isNaN(numB)) {
    setResult("Error: A and B must be numbers");
    setIsError(true);
  } else {
    setResult(`${numA + numB}`);
    setIsError(false);
  }
}

function getResultStyle() {
  return {
    color: isError ? "red" : "black",
    border: isError ? "1px solid red" : "1px solid black",
    backgroundColor: isError ? "#ffe6e6" : "white",
  };
}

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input
        type="text"
        value={a}
        onChange={onA}
        placeholder="Enter number A" 
      />

      <label>B =</label>
      <input type="text"
        value={b}
        onChange={onB}
        placeholder="Enter number B"  
      />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input 
        type="text"
        value={result}
        readOnly
        style={getResultStyle()}
      />
      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;
