import { useState } from "react";

function Calculator() {
  const [inputvalue, setinputvalue] = useState("");

  //   !when we click on our button  👇
  function display(value) {
    setinputvalue(inputvalue + value);
  }
  //   !when we click on our equal button  👇
  function calculate() {
    var answers = eval(inputvalue);
    setinputvalue(answers);
  }
  //   !----------------------------------------------------
  //    !w3schools:
  // Do NOT use eval()
  // Executing JavaScript from a string is an BIG security risk.

  // With eval(), malicious code can run inside your application without permission.

  // With eval(), third-party code can see the scope of your application, which can lead to possible attacks.
  //   !----------------------------------------------------

  //   !this is for remove the page 👇
  function clear() {
    setinputvalue("");
  }
  // !Well, you know what this is, no need to explain 👇
  return (
    <form class="calculator" name="calc">
      <input type="text" class="value" value={inputvalue} />
      <span class="num clear" onClick={() => clear()}>
        c
      </span>
      <span onClick={() => display("/")}>/</span>
      <span onClick={() => display("*")}>*</span>
      <span onClick={() => display("7")}>7</span>
      <span onClick={() => display("8")}>8</span>
      <span onClick={() => display("9")}>9</span>
      <span onClick={() => display("-")}>-</span>
      <span onClick={() => display("4")}>4</span>
      <span onClick={() => display("5")}>5</span>
      <span onClick={() => display("6")}>6</span>
      <span className="plus" onClick={() => display("+")}>
        +
      </span>
      <span onClick={() => display("1")}>1</span>
      <span onClick={() => display("2")}>2</span>
      <span onClick={() => display("3")}>3</span>
      <span onClick={() => display("0")}>0</span>
      <span onClick={() => display("00")}>00</span>
      <span onClick={() => display(".")}>.</span>
      <span class="num equal" onClick={() => calculate()}>
        =
      </span>
    </form>
  );
}

export default Calculator;
