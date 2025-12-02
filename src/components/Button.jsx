import React from "react";

export default function Button({ title, onClick,variant }) {
return (
<button onClick={onClick} className={`btn ${variant}`}>{title}</button>
);
}