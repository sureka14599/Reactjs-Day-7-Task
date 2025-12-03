import React from "react";

function KeyPressInput() {
  const handleKeyDown = () => {
    console.log("Key Pressed");
  };

  return (
    <section>
      <h2>12. Keyboard Event</h2>
      <input
        type="text"
        placeholder="Press any key"
        onKeyDown={handleKeyDown}
      />
    </section>
  );
}

export default KeyPressInput;
