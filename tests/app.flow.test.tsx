import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../src/App";

describe("CodeSnap flow", () => {
  it("applies theme and style controls", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Theme"), { target: { value: "midnight" } });
    fireEvent.change(screen.getByLabelText("Font size"), { target: { value: "20" } });
    fireEvent.change(screen.getByLabelText("Padding"), { target: { value: "40" } });

    expect(screen.getByLabelText("Theme")).toHaveValue("midnight");
    expect(screen.getByLabelText("Font size")).toHaveValue("20");
    expect(screen.getByLabelText("Padding")).toHaveValue("40");
  });
});
