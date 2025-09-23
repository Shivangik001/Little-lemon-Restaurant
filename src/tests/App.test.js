import { render, screen } from "@testing-library/react";
import App from "../App";

test("renders hero heading", () => {
  render(<App />);
  const headingElement = screen.getByRole("heading", {
    level: 1, // ensures it selects <h1>
    name: /Little Lemon/i,
  });
  expect(headingElement).toBeInTheDocument();
});
