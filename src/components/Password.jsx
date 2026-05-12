import React from "react";

export default function Password({ password, setPassword }) {
  return (
    <input className="inpbox"
      type="password"
      placeholder="Enter password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      style={{ padding: "10px", width: "100%" }}
    />
  );
}