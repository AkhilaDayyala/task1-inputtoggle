import React, { useState } from "react";
import "./InputUtility.css";

const InputUtility = () => {
  const [active, setActive] = useState(true);
  const [text, setText] = useState("");

  const handleToggle = () => {
    setActive(!active);
    setText(""); 
  };

  return (
    <div className="container">
      
      {active && (
        <>
          <h1 className="title">
            {text ? text : "Start typing..."}
          </h1>

          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Type something amazing..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
        </>
      )}

      <div className="toggle-section">
        <label className="switch">
          <input type="checkbox" checked={active} onChange={handleToggle} />
          <span className="slider"></span>
        </label>
        <span className="toggle-text">Active Input</span>
      </div>

      <div className="footer">
        PRESS TOGGLE TO RESET
      </div>
    </div>
  );
};

export default InputUtility;
