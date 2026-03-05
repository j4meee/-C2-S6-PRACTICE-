import React, { useState } from "react";
function App() {
  const [isRainy, setIsRainy] = useState(false);

  function onSunClick() {
    setIsRainy(false);
  }

  function onRainClick() {
    setIsRainy(true);
  }

  function getTitle() {
    return isRainy ? "Rainy Time" : "Sunny Time";
  }

  function getBackgroundColor() {
    return isRainy ? "rainy" : "sunny";
  }

  return (
    <main className={getBackgroundColor()}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;
