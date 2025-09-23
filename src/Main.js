// src/Main.js
import React, { useReducer, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "./HomePage";
import BookingPage from "./BookingPage";
import ConfirmedBooking from "./ConfirmedBooking";
import {fetchAPI, submitAPI} from './api'


// Reducer functions
const updateTimes = (state, date) => {
  return fetchAPI(date); // fetch times from API
};

const initializeTimes = () => {
  const today = new Date();
  return fetchAPI(today);
};

function Main() {
  const navigate = useNavigate();

  const [availableTimes, dispatch] = useReducer(updateTimes, initializeTimes());

  // Function to handle form submission
  const submitForm = (formData) => {
    if (submitAPI(formData)) {
      navigate("/confirmed"); // go to confirmation page
    }
  };

  return (
    <main>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/booking"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
            />
          }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
      </Routes>
    </main>
  );
}

export default Main;
