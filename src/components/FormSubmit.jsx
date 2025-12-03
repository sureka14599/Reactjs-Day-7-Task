import React, { useState } from "react";

function FormSubmit() {
  const [formValue, setFormValue] = useState("");
  const [submittedValue, setSubmittedValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // preventDefault to stop page reload
    setSubmittedValue(formValue);
    setFormValue("");
  };

  return (
    <section>
      <h2>8-9. Form Submit + preventDefault()</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter something"
          value={formValue}
          onChange={(e) => setFormValue(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
      {submittedValue && <p>Submitted value: {submittedValue}</p>}
    </section>
  );
}

export default FormSubmit;
