import React, { useState } from "react";


const BookingSlot = ({ time, isAvailable, onSelect }) => (
  <button
    onClick={() => isAvailable && onSelect(time)}
    disabled={!isAvailable}
    style={{
      margin: 6,
      padding: "8px 12px",
      borderRadius: 8,
      border: "none",
      cursor: isAvailable ? "pointer" : "not-allowed",
      background: isAvailable ? "#F4CE14" : "#ddd",
      color: "#000",
      fontWeight: 600,
    }}
  >
    {time}
  </button>
);

export default BookingSlot;
