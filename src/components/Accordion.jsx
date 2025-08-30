import React from "react";
import { useState } from "react";

const Accordion = ({ title, content }) => {
  const [isActive, setIsActice] = useState(false);
  return (
    <section className="accordion-card" key={Math.random()}>
      <div className="header" onClick={() => setIsActice(!isActive)}>
        <div>{title}</div>
        <p className="icon">{isActive ? "-" : "+"}</p>
      </div>

      <div className="content">
        {isActive && <p className="card-info">{content}</p>}
      </div>
    </section>
  );
};

export default Accordion;
