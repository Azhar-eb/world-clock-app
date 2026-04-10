import { useState } from "react";
import ClockCard from "./ClockCard";

const CITY_OPTIONS = [
  { city: "Manama", tz: "Asia/Bahrain" },
  { city: "London", tz: "Europe/London" },
  { city: "New York", tz: "America/New_York" },
  { city: "Tokyo", tz: "Asia/Tokyo" },
  { city: "Dubai", tz: "Asia/Dubai" },
  { city: "Paris", tz: "Europe/Paris" },
  { city: "Sydney", tz: "Australia/Sydney" }
];

export default function App() {
  const [clocks, setClocks] = useState([
    { city: "Manama", tz: "Asia/Bahrain" },
    { city: "London", tz: "Europe/London" }
  ]);

  const [selectedCity, setSelectedCity] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // ➕ Add city
  const addCity = () => {
    const cityObj = CITY_OPTIONS.find(c => c.city === selectedCity);
    if (!cityObj) return;

    // prevent duplicates
    if (clocks.find(c => c.city === cityObj.city)) return;

    setClocks([...clocks, cityObj]);
    setSelectedCity("");
  };

  // ❌ Remove city
  const removeCity = (city) => {
    setClocks(clocks.filter(c => c.city !== city));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 20,
        background: darkMode ? "#111" : "#f5f5f5",
        color: darkMode ? "white" : "black",
        transition: "0.3s"
      }}
    >
      <h1>🌍 World Clock App</h1>

      {/* 🌙 Dark Mode Toggle */}
      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <hr />

      {/* 🔎 Search Dropdown */}
      <div style={{ marginBottom: 20 }}>
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
        >
          <option value="">-- Select City --</option>
          {CITY_OPTIONS.map((c) => (
            <option key={c.city} value={c.city}>
              {c.city}
            </option>
          ))}
        </select>

        <button onClick={addCity} style={{ marginLeft: 10 }}>
          ➕ Add City
        </button>
      </div>

      {/* 🕒 Clock Grid */}
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {clocks.map((c) => (
          <ClockCard
            key={c.city}
            city={c.city}
            tz={c.tz}
            onRemove={() => removeCity(c.city)}
          />
        ))}
      </div>
    </div>
  );
}