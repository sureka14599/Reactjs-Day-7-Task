import React from "react";

function ButtonClick() {
  const handleClick = () => {
    console.log("Button Clicked");
  };

  return (
    <section>
      <h2>2. Button Click Event</h2>
      <button onClick={handleClick}>Click Me</button>
    </section>
  );
}

export default ButtonClick;
