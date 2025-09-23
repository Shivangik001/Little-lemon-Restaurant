import React from "react";
import { render, screen } from "@testing-library/react";
import App from "../App";

test("renders hero heading", () => {
  render(<App />);

  // Instead of getByText(/Little Lemon/i) which caused duplicates
  const headingElement = screen.getByRole("heading", {
    level: 1,
    name: /little lemon/i,
  });

  expect(headingElement).toBeInTheDocument();
});
