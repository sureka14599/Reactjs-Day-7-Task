import React from "react";

function MouseOverButton() {
  return (
    <section>
      <h2>11. Mouse Over Event</h2>
      <button onMouseOver={() => console.log("Mouse Over")}>
        Hover Over Me
      </button>
    </section>
  );
}

export default MouseOverButton;
