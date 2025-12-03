import React, { useState } from "react";

function DisableOnClick() {
  const [disabled, setDisabled] = useState(false);

  const handleClick = () => {
    console.log("Disable button clicked");
    setDisabled(true);
  };

  return (
    <section>
      <h2>13. Disable Button on Click</h2>
      <button onClick={handleClick} disabled={disabled}>
        {disabled ? "Disabled" : "Click to Disable"}
      </button>
    </section>
  );
}

export default DisableOnClick;
