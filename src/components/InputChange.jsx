import React, { useState } from "react";

function InputChange() {
  const [value, setValue] = useState("");

  return (
    <section>
      <h2>7. Input Change Event</h2>
      <input
        type="text"
        placeholder="Type here..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <p>Current value: {value}</p>
    </section>
  );
}

export default InputChange;
