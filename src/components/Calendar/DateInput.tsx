import React, { useState } from "react";
import Calendar from "./Calendar";
import { formatDate } from "../../utils/formatDate";

interface Props {
  label: string;
  value: Date | null;
  onChange: (date: Date) => void;
}

const DateInput: React.FC<Props> = ({ label, value, onChange }) => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ marginBottom: 20, position: "relative" }}>
      <label>{label}</label>
      <br />

      <input
        readOnly
        style={{
          padding: 10,
          width: "250px",
          border: "1px solid black",
          cursor: "pointer"
        }}
        value={formatDate(value)}
        onClick={() => setOpen(!open)}
      />

      {open && (
        <div
          style={{
            position: "absolute",
            zIndex: 100,
            marginTop: 5,
            background: "white",
            border: "1px solid #ddd",
            borderRadius: 8,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
          }}
        >
          <Calendar
            date={value || new Date()}
            onSelect={(d) => {
              onChange(d);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
};

export default DateInput;
