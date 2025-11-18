import React, { useState } from "react";

interface Props {
  date: Date;
  onSelect: (date: Date) => void;
}

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const Calendar: React.FC<Props> = ({ date, onSelect }) => {
  const [selectedMonth, setSelectedMonth] = useState(date.getMonth());
  const [selectedYear, setSelectedYear] = useState(date.getFullYear());

  // dropdown states
  const [showMonth, setShowMonth] = useState(false);
  const [showYear, setShowYear] = useState(false);

  const toggleMonth = () => {
    setShowMonth(!showMonth);
    setShowYear(false); // close year dropdown
  };

  const toggleYear = () => {
    setShowYear(!showYear);
    setShowMonth(false); // close month dropdown
  };

  const firstDay = new Date(selectedYear, selectedMonth, 1).getDay();
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();

  const cells: React.ReactNode[] = [];

  // empty cells before the 1st day
  for (let i = 0; i < firstDay; i++) {
    cells.push(
      <div
        key={"empty-" + i}
        style={{
          height: 34,
          background: "#f3f4f6",
          borderRadius: 6,
        }}
      ></div>
    );
  }

  // actual date cells
  for (let d = 1; d <= daysInMonth; d++) {
    const thisDate = new Date(selectedYear, selectedMonth, d);

    const isSelected =
      d === date.getDate() &&
      selectedMonth === date.getMonth() &&
      selectedYear === date.getFullYear();

    cells.push(
      <div
        key={d}
        onClick={() => onSelect(thisDate)}
        style={{
          height: 34,
          paddingTop: 6,
          textAlign: "center",
          cursor: "pointer",
          borderRadius: 6,
          background: isSelected ? "#2563eb" : "white",
          color: isSelected ? "white" : "black",
          border: "1px solid #e5e7eb",
        }}
      >
        {d}
      </div>
    );
  }

  // years list
  const years: number[] = [];
  for (let y = 1960; y <= 2050; y++) years.push(y);

  return (
    <div style={{ width: 260, padding: 10 }}>
      {/* Month + Year Dropdown Container */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        
        {/* Month Dropdown */}
        <div style={{ position: "relative", flex: 1 }}>
          <div
            onClick={toggleMonth}
            style={{
              padding: 8,
              borderRadius: 6,
              border: "1px solid #ccc",
              cursor: "pointer",
              background: "#fff",
            }}
          >
            {months[selectedMonth]}
          </div>

          {showMonth && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                width: "100%",
                maxHeight: 150,
                overflowY: "auto",
                background: "#fff",
                border: "1px solid #ccc",
                borderRadius: 6,
                zIndex: 999,
              }}
            >
              {months.map((m, i) => (
                <div
                  key={m}
                  onClick={() => {
                    setSelectedMonth(i);
                    setShowMonth(false);
                  }}
                  style={{
                    padding: 8,
                    cursor: "pointer",
                    background: i === selectedMonth ? "#e0e7ff" : "white",
                  }}
                >
                  {m}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Year Dropdown */}
        <div style={{ position: "relative", flex: 1 }}>
          <div
            onClick={toggleYear}
            style={{
              padding: 8,
              borderRadius: 6,
              border: "1px solid #ccc",
              cursor: "pointer",
              background: "#fff",
            }}
          >
            {selectedYear}
          </div>

          {showYear && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                width: "100%",
                maxHeight: 150,
                overflowY: "auto",
                background: "#fff",
                border: "1px solid #ccc",
                borderRadius: 6,
                zIndex: 999,
              }}
            >
              {years.map((y) => (
                <div
                  key={y}
                  onClick={() => {
                    setSelectedYear(y);
                    setShowYear(false);
                  }}
                  style={{
                    padding: 8,
                    cursor: "pointer",
                    background: y === selectedYear ? "#e0e7ff" : "white",
                  }}
                >
                  {y}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Weekday headers */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          paddingBottom: 5,
          borderBottom: "1px solid #ddd",
        }}
      >
        {days.map((d) => (
          <div
            key={d}
            style={{
              textAlign: "center",
              fontWeight: "bold",
              fontSize: 12,
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Date Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          marginTop: 10,
          gap: 4,
        }}
      >
        {cells}
      </div>
    </div>
  );
};

export default Calendar;
