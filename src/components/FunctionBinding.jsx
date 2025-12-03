import React from "react";

function FunctionBinding() {
  const handleClickFunction = () => {
    console.log("Function handler called from onClick");
  };

  return (
    <section>
      <h2>3. Function Binding in Functional Components</h2>
      <button onClick={handleClickFunction}>Call Function</button>
    </section>
  );
}

export default FunctionBinding;
