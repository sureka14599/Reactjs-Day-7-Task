import React from "react";

function PassArgsButton() {
  const sayHello = (name) => {
    console.log(`Hello, ${name}`);
  };

  return (
    <section>
      <h2>6. Passing Arguments to Event Handlers</h2>
      <button onClick={() => sayHello("John")}>
        Say Hello to John
      </button>
    </section>
  );
}

export default PassArgsButton;
