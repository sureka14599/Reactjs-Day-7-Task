import React from "react";

function IntroEvents() {
  const text =
    "In React, event handling is done by passing functions (event handlers) to JSX attributes like onClick or onChange. React wraps browser events into synthetic events so the same code works across different browsers.";

  return (
    <section>
      <h2>1. Introduction to Events</h2>
      <p>{text}</p>
    </section>
  );
}

export default IntroEvents;
