import React from "react";
import "./style.css";
import Counter from "./components/Counter";
import Todo from "./components/Todo";
import Meals from "./components/Meals";
import Calculator from "./components/Calculator";
import ToggleBackgroundColor from "./components/ToggleBackgroundColor";
import HiddenSearchBar from "./components/HiddenSearchBar";
import Testimonials from "./components/Testimonials";
import Accordion from "./components/Accordion";
// import { accordionData } from "./utils/content";
import Form from "./components/Form";

const App = () => {
  return (
    <div>
      {/* 01. Counter Project component 👇 */}
      {/* <Counter /> */}
      {/* --------------------------------- */}
      {/* 02. Todo Project component 👇 */}
      {/* <Todo /> */}
      {/* --------------------------------- */}
      {/* 03. Meals API Project component 👇 */}
      {/* <Meals /> */}
      {/* --------------------------------- */}
      {/* 04. Calculator Project component 👇 */}
      {/* <Calculator /> */}
      {/* --------------------------------- */}
      {/* 05. Color Toggler Project component 👇 */}
      {/* <ToggleBackgroundColor /> */}
      {/* --------------------------------- */}
      {/* 06. Search Icon Project component 👇 */}
      {/* <HiddenSearchBar /> */}
      {/* --------------------------------- */}
      {/* 07. Testamonails Project component 👇 */}
      {/* <Testimonials /> */}
      {/* --------------------------------- */}
      {/* 08. Accordions Project component 👇 */}
      {/* <div className="accordion">
        {accordionData.map(({ title, content }) => (
          <Accordion title={title} content={content} />
        ))}
      </div> */}
      {/* --------------------------------- */}
      {/* 09. Form Validation Project component 👇 */}
      <Form />
      {/* --------------------------------- */}
    </div>
  );
};

export default App;
