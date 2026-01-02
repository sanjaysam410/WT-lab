/* Step1 npx create-react-app react-demo
   Step2 cd react-demo
   Step3 Replace the code in src/App.js with the following code
   Step4 npm start
*/

import React from "react";

function Welcome() {
  const user = "Alice";
  return <h2>Hello, {user}! Welcome to React JSX Demo 🚀</h2>;
}

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <Welcome />
      <p>This is rendered using JSX (JavaScript + XML).</p>
    </div>
  );
}

export default App;