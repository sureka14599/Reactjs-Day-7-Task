import React from "react";

import IntroEvents from "./components/IntroEvents";
import ButtonClick from "./components/ButtonClick";
import FunctionBinding from "./components/FunctionBinding";
import InlineHandler from "./components/InlineHandler";
import EventObjectButton from "./components/EventObjectButton";
import PassArgsButton from "./components/PassArgsButton";
import InputChange from "./components/InputChange";
import FormSubmit from "./components/FormSubmit";
import ToggleVisibility from "./components/ToggleVisibility";
import MouseOverButton from "./components/MouseOverButton";
import KeyPressInput from "./components/KeyPressInput";
import DisableOnClick from "./components/DisableOnClick";

function App() {
  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h1>React Event Handling Tasks</h1>

      <IntroEvents />
      <ButtonClick />
      <FunctionBinding />
      <InlineHandler />
      <EventObjectButton />
      <PassArgsButton />
      <InputChange />
      <FormSubmit />
      <ToggleVisibility />
      <MouseOverButton />
      <KeyPressInput />
      <DisableOnClick />
    </div>
  );
}

export default App;
