/* Step1 npx create-react-app 6b
  Step2 cd 6b
  step3 Replace the code in src/App.js with the following code
  Step4 npm start */
import React, { useState } from "react";

// List Component function 
function FruitList() { 
  const fruits = ["Apple", "Banana", "Mango", "Orange"];   
  return ( 
    <div> 
      <h3>Fruit List:</h3> 
      <ul> 
        {fruits.map((fruit, index) => ( <li key={index}>{fruit}</li> ))} 
      </ul> 
    </div>
  );
}

// Form Component function
function NameForm() { 
  const [name, setName] = useState(""); 
  function handleSubmit(e) { 
    e.preventDefault(); 
    alert(`Welcome, ${name}!`); 
    setName("");  
  }  
  return ( 
    <div> 
      <h3>Form Example:</h3> 
      <form onSubmit={handleSubmit}> 
        <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} /> 
        <button type="submit">Submit</button> 
      </form> 
    </div>
  ); 
}

export default function App() {
  return (
    <div>
      <FruitList />
      <NameForm />
    </div>
  );
}
