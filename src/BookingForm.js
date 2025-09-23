import React, { useState, useEffect, useRef } from "react";

// Optional: if you created the api wrapper (recommended)
import { submitAPI as fallbackSubmitAPI } from "./api";

/**
 * Props:
 * - availableTimes: array of string times (["17:00", "18:00"])
 * - dispatch: reducer dispatch used to update times (dispatch({ type: "UPDATE_DATE", date }))
 * - submitForm: optional function(formData) provided by parent (Main) that handles submission + navigation
 */
export default function BookingForm({
  availableTimes = [],
  dispatch = () => {},
  submitForm,
}) {
  // Controlled fields
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("Birthday");

  // UI state
  const [touched, setTouched] = useState({
    date: false,
    time: false,
    guests: false,
  });
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef(null);

  // Compute today's date string for input min attribute: YYYY-MM-DD
  const todayStr = new Date().toISOString().split("T")[0];

  // Mark field touched
  const touch = (field) => setTouched((t) => ({ ...t, [field]: true }));

  // Validate single fields
  const validate = () => {
    const nextErrors = {};

    // date: required and not in the past
    if (!date) {
      nextErrors.date = "Please choose a date.";
    } else {
      const selected = new Date(date);
      const today = new Date();
      // normalize to yyyy-mm-dd comparison by zeroing time
      selected.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);
      if (selected < today) nextErrors.date = "Date cannot be in the past.";
    }

    // time: required and must be in availableTimes
    if (!time) {
      nextErrors.time = "Please select a time.";
    } else if (!availableTimes.includes(time)) {
      nextErrors.time = "Selected time is not available for this date.";
    }

    // guests: required and between 1 and 10
    const guestsNum = Number(guests);
    if (!guests || Number.isNaN(guestsNum)) {
      nextErrors.guests = "Please enter number of guests.";
    } else if (guestsNum < 1) {
      nextErrors.guests = "At least one guest is required.";
    } else if (guestsNum > 10) {
      nextErrors.guests = "Maximum 10 guests are allowed.";
    }

    setErrors(nextErrors);
    setIsValid(Object.keys(nextErrors).length === 0);
  };

  // Run validation whenever relevant fields change
  useEffect(() => {
    validate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, time, guests, occasion, availableTimes]);

  // When date changes we must inform parent (Main) to update availableTimes
  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setDate(newDate);
    touch("date");

    // dispatch so Main can fetch availableTimes for new date
    // action format expected: { type: "UPDATE_DATE", date: "<YYYY-MM-DD>" }
    try {
      dispatch({ type: "UPDATE_DATE", date: newDate });
    } catch (err) {
      // swallow if dispatch not provided
      // console.warn("dispatch not provided or error dispatching", err);
    }

    // reset time selection when date changes
    setTime("");
  };

  // When a slot button is clicked (if you use slots), set time and touch
  const selectTime = (t) => {
    setTime(t);
    touch("time");
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Mark all touched so errors appear
    setTouched({ date: true, time: true, guests: true });

    // Re-validate before sending
    validate();
    if (!isValid) {
      return;
    }

    const formData = { date, time, guests, occasion };

    setSubmitting(true);
    try {
      let success = false;
      if (typeof submitForm === "function") {
        // parent handles submission and navigation
        success = await submitForm(formData);
      } else if (
        typeof window !== "undefined" &&
        typeof window.submitAPI === "function"
      ) {
        success = window.submitAPI(formData);
      } else {
        // fallback wrapper (if you created src/api.js)
        success = fallbackSubmitAPI ? await fallbackSubmitAPI(formData) : true;
      }

      if (success) {
        // If parent handles navigation it will do it; otherwise show a simple confirmation
        // For best UX the parent should navigate to ConfirmedBooking
        // We'll set a small success message here if parent doesn't navigate:
        // (You could also reset the form)
        // reset
        setDate("");
        setTime("");
        setGuests(1);
        setOccasion("Birthday");
      } else {
        // API returned false
        setErrors((prev) => ({
          ...prev,
          submit: "Unable to submit reservation. Please try again.",
        }));
      }
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        submit: "An error occurred. Please try again.",
      }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      className="booking-form"
      onSubmit={handleSubmit}
      noValidate /* we use both HTML5 and React validation */
    >
      {/* DATE */}
      <div className="field">
        <label htmlFor="date">Choose date</label>
        <input
          id="date"
          name="date"
          type="date"
          value={date}
          onChange={handleDateChange}
          onBlur={() => touch("date")}
          min={todayStr}
          aria-invalid={errors.date ? "true" : "false"}
          aria-describedby={errors.date ? "date-error" : undefined}
          required
        />
        {touched.date && errors.date && (
          <div id="date-error" className="field-error" role="alert">
            {errors.date}
          </div>
        )}
      </div>

      {/* TIME */}
      <div className="field">
        <label htmlFor="time">Choose time</label>
        <select
          id="time"
          name="time"
          value={time}
          onChange={(e) => {
            setTime(e.target.value);
            touch("time");
          }}
          onBlur={() => touch("time")}
          aria-invalid={errors.time ? "true" : "false"}
          aria-describedby={errors.time ? "time-error" : undefined}
          required
        >
          <option value="">Select a time</option>
          {availableTimes && availableTimes.length > 0 ? (
            availableTimes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))
          ) : (
            <option value="" disabled>
              No times available
            </option>
          )}
        </select>
        {touched.time && errors.time && (
          <div id="time-error" className="field-error" role="alert">
            {errors.time}
          </div>
        )}
      </div>

      {/* GUESTS */}
      <div className="field">
        <label htmlFor="guests">Number of guests</label>
        <input
          id="guests"
          name="guests"
          type="number"
          min="1"
          max="10"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          onBlur={() => touch("guests")}
          aria-invalid={errors.guests ? "true" : "false"}
          aria-describedby={errors.guests ? "guests-error" : undefined}
          required
        />
        {touched.guests && errors.guests && (
          <div id="guests-error" className="field-error" role="alert">
            {errors.guests}
          </div>
        )}
      </div>

      {/* OCCASION */}
      <div className="field">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        >
          <option>Birthday</option>
          <option>Anniversary</option>
          <option>Other</option>
        </select>
      </div>

      {/* submit / API error */}
      {errors.submit && (
        <div className="submit-error" role="alert">
          {errors.submit}
        </div>
      )}

      <div className="field">
        <button
          type="submit"
          disabled={!isValid || submitting}
          aria-disabled={!isValid || submitting}
        >
          {submitting ? "Submitting..." : "Confirm Booking"}
        </button>
      </div>
    </form>
  );
}
