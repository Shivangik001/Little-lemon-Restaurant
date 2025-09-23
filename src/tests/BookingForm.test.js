import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import BookingForm from "../BookingForm";

describe("BookingForm validation", () => {
  const mockDispatch = jest.fn();
  const mockSubmitForm = jest.fn(() => true);

  const setup = (props = {}) => {
    return render(
      <BookingForm
        availableTimes={["17:00", "18:00"]}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
        {...props}
      />
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ------------------------
  // Step 1: HTML5 attributes
  // ------------------------
  test("date input has required and min attributes", () => {
    setup();
    const dateInput = screen.getByLabelText(/choose date/i);
    expect(dateInput).toHaveAttribute("required");
    expect(dateInput).toHaveAttribute("min"); // min = today’s date
  });

  test("time select has required attribute", () => {
    setup();
    const timeSelect = screen.getByLabelText(/choose time/i);
    expect(timeSelect).toHaveAttribute("required");
  });

  test("guests input has required, min=1 and max=10 attributes", () => {
    setup();
    const guestsInput = screen.getByLabelText(/number of guests/i);
    expect(guestsInput).toHaveAttribute("required");
    expect(guestsInput).toHaveAttribute("min", "1");
    expect(guestsInput).toHaveAttribute("max", "10");
  });

  // ------------------------
  // Step 2: JS validation
  // ------------------------
  test("shows error if date is empty and touched", async () => {
    setup();
    const dateInput = screen.getByLabelText(/choose date/i);

    fireEvent.blur(dateInput); // mark as touched without entering
    await waitFor(() => {
      expect(screen.getByText(/please choose a date/i)).toBeInTheDocument();
    });
  });

  test("shows error if guests < 1", async () => {
    setup();
    const guestsInput = screen.getByLabelText(/number of guests/i);

    fireEvent.change(guestsInput, { target: { value: "0" } });
    fireEvent.blur(guestsInput);

    await waitFor(() => {
      expect(
        screen.getByText(/at least one guest is required/i)
      ).toBeInTheDocument();
    });
  });

  test("shows error if guests > 10", async () => {
    setup();
    const guestsInput = screen.getByLabelText(/number of guests/i);

    fireEvent.change(guestsInput, { target: { value: "15" } });
    fireEvent.blur(guestsInput);

    await waitFor(() => {
      expect(
        screen.getByText(/maximum 10 guests are allowed/i)
      ).toBeInTheDocument();
    });
  });

  test("disables submit button when form is invalid", () => {
    setup();
    const submitButton = screen.getByRole("button", {
      name: /confirm booking/i,
    });
    expect(submitButton).toBeDisabled();
  });

  test("enables submit button when form is valid", async () => {
    setup();
    const dateInput = screen.getByLabelText(/choose date/i);
    const timeSelect = screen.getByLabelText(/choose time/i);
    const guestsInput = screen.getByLabelText(/number of guests/i);

    // fill valid values
    const todayStr = new Date().toISOString().split("T")[0];
    fireEvent.change(dateInput, { target: { value: todayStr } });
    fireEvent.change(timeSelect, { target: { value: "17:00" } });
    fireEvent.change(guestsInput, { target: { value: "4" } });

    await waitFor(() => {
      const submitButton = screen.getByRole("button", {
        name: /confirm booking/i,
      });
      expect(submitButton).toBeEnabled();
    });
  });

  // ------------------------
  // Step 3: Submission
  // ------------------------
  test("calls submitForm with correct data when form is valid", async () => {
    setup();
    const dateInput = screen.getByLabelText(/choose date/i);
    const timeSelect = screen.getByLabelText(/choose time/i);
    const guestsInput = screen.getByLabelText(/number of guests/i);
    const occasionSelect = screen.getByLabelText(/occasion/i);

    const todayStr = new Date().toISOString().split("T")[0];
    fireEvent.change(dateInput, { target: { value: todayStr } });
    fireEvent.change(timeSelect, { target: { value: "17:00" } });
    fireEvent.change(guestsInput, { target: { value: "3" } });
    fireEvent.change(occasionSelect, { target: { value: "Anniversary" } });

    const submitButton = screen.getByRole("button", {
      name: /confirm booking/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockSubmitForm).toHaveBeenCalledWith({
        date: todayStr,
        time: "17:00",
        guests: "3",
        occasion: "Anniversary",
      });
    });
  });
});
