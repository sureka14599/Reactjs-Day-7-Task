import React from "react";

function InlineHandler() {
  return (
    <section>
      <h2>4. Inline Event Handler</h2>
      <button onClick={() => console.log("Inline arrow function click")}>
        Inline Handler
      </button>
    </section>
  );
}

export default InlineHandler;
