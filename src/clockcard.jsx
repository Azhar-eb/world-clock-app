import { useEffect, useState } from "react";

export default function ClockCard({ city, tz, onRemove }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }).format(now);

      setTime(formatted);
    }, 1000);

    return () => clearInterval(interval);
  }, [tz]);

  return (
    <div
      style={{
        padding: 20,
        borderRadius: 12,
        width: 180,
        textAlign: "center",
        background: "white",
        color: "black",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        position: "relative"
      }}
    >
      {/* ❌ Remove Button */}
      <button
        onClick={onRemove}
        style={{
          position: "absolute",
          top: 5,
          right: 5,
          border: "none",
          background: "red",
          color: "white",
          borderRadius: 5,
          cursor: "pointer"
        }}
      >
        X
      </button>

      <h3>{city}</h3>
      <p style={{ fontSize: 22 }}>{time}</p>
    </div>
  );
}