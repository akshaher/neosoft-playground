import TabButton from "./TabButton";
import { EXAMPLE_DATA } from "../assets/data";
import { useState } from "react";
import Section from "./Section";

export default function Example() {
  const [selectedTopic, setSelectedTopic] = useState();

  function handleSelect(selectedValue) {
    setSelectedTopic(selectedValue);
  }

  return (

    <Section  title="Example" id="examples">
      <menu className="menuBtn">
        <TabButton
          label="Component"
          isActivated={selectedTopic === "component"}
          onSelect={() => {
            handleSelect("component");
          }}
        />
        <TabButton
          label="JSX"
          isActivated={selectedTopic === "JSX"}
          onSelect={() => {
            handleSelect("JSX");
          }}
        />
        <TabButton
          label="Props"
          isActivated={selectedTopic === "props"}
          onSelect={() => {
            handleSelect("props");
          }}
        />
        <TabButton
          label="State"
          isActivated={selectedTopic === "state"}
          onSelect={() => {
            handleSelect("state");
          }}
        />
      </menu>

      {selectedTopic ? (
        <div id="content">
          <h2>{EXAMPLE_DATA[selectedTopic].title}</h2>
          <p>{EXAMPLE_DATA[selectedTopic].desc}</p>
          <pre>{EXAMPLE_DATA[selectedTopic].code}</pre>
        </div>
      ) : (
        <div>
          <p>Please Select a topic to see the description</p>
        </div>
      )}
    </Section>
    
  );
}
