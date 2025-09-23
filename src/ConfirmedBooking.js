// src/ConfirmedBooking.js
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

function ConfirmedBooking() {
  return (
    <div className="confirmed-container">
      <div className="confirmed-card" role="status" aria-label="polite">
        <FaCheckCircle className="confirmed-icon" />
        <h1>Booking Confirmed 🎉</h1>
        <p>
          Your table has been successfully reserved at{" "}
          <strong>Little Lemon</strong>!
        </p>
        <p>We can’t wait to serve you 🍋</p>
        <Link to="/" className="back-home-btn">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default ConfirmedBooking;
