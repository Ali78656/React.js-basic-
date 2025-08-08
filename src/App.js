import "./App.css";
import Nav from "./components/Nav";
import Intoduction from "./components/Inroduction";
import Education from "./components/Education";
import Footer from "./components/Footer";
import { createContext } from "react";  

export const DevContext = createContext();  // Create Context

const App = () => {
  const name = "Ali Hassan";
  const skill = "Front-end web developer";
  const hobby = "Coding";
  return (
    <div className="App">
    
      <header className="App-header">
      <DevContext.Provider value={"  Mern stack dev"}>  {/* Provide Context */}
        <Intoduction username={name} />
        </DevContext.Provider>
        <Nav  age={20} skill={skill} hobby={hobby} />
        <Education />
        <Footer />
      </header>
    </div>
  );
};

export default App;


// useState and useEffect Example
// import React, { useState, useEffect } from "react";

// const Multiple = () => {
//   const [counter, setCounter] = useState(0);
//   const [name, setName] = useState("Ali");

//   useEffect(() => {
//     console.log("Counter Changed:", counter);
//   }, [counter,name]);

//   const handel = () => {
//     setCounter(counter + 1);
//   };

//   const change = () => {
//     setName("Hassan");
//   };

//   return (
//     <div>
//       <h1>Counter : {counter}</h1>
//       <h2>Name: {name}</h2>
//       <button onClick={handel}>Increament</button>
//       <button onClick={change}>Change Name</button>
//     </div>
//   );
// };

// export default Multiple;
