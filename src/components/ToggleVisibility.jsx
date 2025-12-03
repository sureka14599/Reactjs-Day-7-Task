import React, { useState } from "react";

function ToggleVisibility() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <section>
      <h2>10. Toggle Visibility on Button Click</h2>
      <button onClick={() => setIsVisible((prev) => !prev)}>
        {isVisible ? "Hide Text" : "Show Text"}
      </button>
      {isVisible && <p>Hide button from Toggle.</p>}
    </section>
  );
}

export default ToggleVisibility;
