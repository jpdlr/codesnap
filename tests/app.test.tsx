import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../src/App";

describe("CodeSnap App", () => {
  it("renders heading and controls", () => {
    render(<App />);
    expect(screen.getByText(/Code to Image/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Theme")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Export PNG" })).toBeInTheDocument();
  });

  it("updates file name and toggles line numbers", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("File name"), { target: { value: "auth-snippet" } });
    expect(screen.getByLabelText("File name")).toHaveValue("auth-snippet");

    const checkbox = screen.getByLabelText("Show line numbers");
    expect(checkbox).toBeChecked();
    fireEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });
});
