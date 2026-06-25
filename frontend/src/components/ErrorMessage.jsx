import React from "react";

export default function ErrorMessage({ message }) {
  return (
    <div className="error-box">
      <span className="error-icon">⚠️</span>
      <span className="error-msg">{message}</span>
    </div>
  );
}
