import React, { useState } from "react";
import DateInput from "./components/Calendar/DateInput";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [doj, setDoj] = useState<Date | null>(null);
  const [dor, setDor] = useState<Date | null>(null);

  return (
    <div style={{ padding: 30 }}>
      <h2>Calender</h2>

      <DateInput label="Date of Joining" value={doj} onChange={setDoj} />
      <DateInput label="Date of Resignation" value={dor} onChange={setDor} />

      <button style={{ padding: "8px 16px", marginTop: 20 }}>Submit</button>
    </div>
  );
}

export default App;
