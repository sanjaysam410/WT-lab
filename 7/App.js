/* Step1 npx create-react-app 7b
   Step2 cd 7b
   Step3 npm install react-router-dom
   Step4 Replace the code in src/App.js with the following code
   Step5 npm start
*/
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Home Page
function Home() {
  return (
    <div>
      <h2>🏠 Home Page</h2>
      <p>Welcome to the Home page.</p>
    </div>
  );
}

// About Page
function About() {
  return (
    <div>
      <h2>ℹ️ About Page</h2>
      <p>This page demonstrates React Router navigation.</p>
    </div>
  );
}

// Main App Component with Router
function App() {
  return (
    <Router>
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h1>React Routing Demo</h1>
        <nav>
          <Link to="/" style={{ margin: "10px" }}>Home</Link>
          <Link to="/about" style={{ margin: "10px" }}>About</Link>
        </nav>
        <hr />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;