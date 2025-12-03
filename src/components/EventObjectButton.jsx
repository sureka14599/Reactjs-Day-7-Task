import React from "react";

function EventObjectButton() {
  const handleShowEvent = (event) => {
    console.log("Event object:", event);
  };

  return (
    <section>
      <h2>5. Event Object</h2>
      <button onClick={handleShowEvent}>Show Event Object</button>
    </section>
  );
}

export default EventObjectButton;
