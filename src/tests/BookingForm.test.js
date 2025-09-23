import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "../BookingForm";

describe("BookingForm", () => {
  const mockSubmitForm = jest.fn();
  const mockDispatch = jest.fn();
  const availableTimes = ["17:00", "18:00", "19:00"];

  test("renders booking form fields", () => {
    render(
      <BookingForm
        availableTimes={availableTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );

    expect(screen.getByLabelText(/Choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Occasion/i)).toBeInTheDocument();
  });

  test("submits form with correct data", () => {
    render(
      <BookingForm
        availableTimes={availableTimes}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );

    fireEvent.change(screen.getByLabelText(/Choose date/i), {
      target: { value: "2025-09-30" },
    });

    fireEvent.change(screen.getByLabelText(/Choose time/i), {
      target: { value: "18:00" },
    });

    fireEvent.change(screen.getByLabelText(/Number of guests/i), {
      target: { value: "3" },
    });

    fireEvent.change(screen.getByLabelText(/Occasion/i), {
      target: { value: "Birthday" },
    });

   fireEvent.click(screen.getByRole("button", { name: /Confirm Booking/i }));

    

    expect(mockSubmitForm).toHaveBeenCalledWith({
      date: "2025-09-30",
      time: "18:00",
      guests: "3",
      occasion: "Birthday",
    });
  });
});
