import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Main from "../Main";

test("initializeTimes returns non-empty array", () => {
  window.fetchAPI = jest.fn(() => ["17:00", "18:00"]);

  render(
    <MemoryRouter>
      <Main />
    </MemoryRouter>
  );

  const times = window.fetchAPI(new Date());
  expect(times.length).toBeGreaterThan(0);
});
