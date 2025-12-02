import React from "react";

export default function Input({ placeholder, value, onChange, type = "text", error }) {
  return (
    <div className="form-group">
      <input 
        type={type} 
        placeholder={placeholder} 
        value={value} 
        onChange={(e) => onChange(e.target.value)} 
      />
      {error && <p className="error">{error}</p>}
    </div>
  );
}
