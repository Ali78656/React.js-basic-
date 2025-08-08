import React, { useContext } from "react";
import {DevContext} from  '../App' // Import Context from App.js

const Intoduction = ({username}) => {
  const value = useContext(DevContext); // Use Context
  return (
    <div>
      My skill is{value}
      <nav>
        <h1 className="change"> {username}</h1>
        <ul>
          <li>
            <a style={{ color: "blue", fontSize: "40px" }}>Home</a>
          </li>
          <li>
            <a style={{ color: "blue", fontSize: "40px" }}>About me</a>
          </li>
          <li>
            <a style={{ color: "blue", fontSize: "40px" }}>Resume</a>
          </li>
        </ul>
        
      </nav>
    </div>
  );
};

export default Intoduction;
