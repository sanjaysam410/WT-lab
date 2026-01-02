/* Step1 npx create-react-app react-demo
   Step2 cd react-demo
   Step3 Replace the code in src/App.js with the following code
   Step4 npm start
*/

import React, { useState } from "react";

// Props Component
function Welcome(props) {
  return <h3>Hello, {props.name}!</h3>;
}

// Event Component
function ClickButton() {
  function handleClick() {
    alert("Button was clicked!");
  }
  return (
    <div>
      <h3>Click Event Example:</h3>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>React Props and Events Demo</h1>
      <Welcome name="John" />
      <ClickButton />
    </div>
  );
}

export default App;