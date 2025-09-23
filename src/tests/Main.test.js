// src/tests/Main.test.js
import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Main from "../Main";

describe("Main component", () => {
  beforeEach(() => {
    window.fetchAPI = jest.fn(() => ["17:00", "18:00"]);
  });

  test("initializeTimes returns non-empty array", () => {
    render(
      <MemoryRouter initialEntries={["/booking"]}>
        <Main />
      </MemoryRouter>
    );

    const timeSelect = screen.getByLabelText(/choose time/i);
    expect(timeSelect.options.length).toBeGreaterThan(1);
  });
});
