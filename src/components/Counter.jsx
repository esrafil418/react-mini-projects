// !01. Counter Project 😎-----------------------
import React, { useState } from "react";
import "../style.css";

const Counter = () => {
  // ?useState Hook: 👇----------------------------
  const [count, setCount] = useState(0);
  //   ?-------------------------------------------
  // !functions of onClick: 👇---------------------------
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  //   !-------------------------------------------------

  //   ?What is displayed on our page? 🤩👇
  return (
    <div className="container">
      <div>
        <h1 className="number">{count}</h1>
      </div>
      {/* 2buttont created for increment & decrement number 👇 */}
      <div className="btns-container">
        <button onClick={increment} className="increment">
          +
        </button>
        <button onClick={decrement} className="increment">
          -
        </button>
      </div>
    </div>
  );
};

export default Counter;
