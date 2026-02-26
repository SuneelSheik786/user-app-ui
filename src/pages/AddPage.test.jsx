import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import AddPage from "./AddPage";
import { addUser } from "../api/users";
import { MemoryRouter } from "react-router-dom";

// Mock API and navigation
jest.mock("../api/users");
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate
}));

describe("AddPage", () => {
  // ✅ Ensures validation errors are shown when form is submitted empty
  test("shows validation errors when form is invalid", async () => {
    render(
      <MemoryRouter>
        <AddPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText("Add User"));

    expect(await screen.findByText("Name must be 2–100 chars")).toBeInTheDocument();
    expect(await screen.findByText("Age must be between 0–120")).toBeInTheDocument();
    expect(await screen.findByText("City required")).toBeInTheDocument();
    expect(await screen.findByText("State required")).toBeInTheDocument();
    expect(await screen.findByText("Pincode must be 4–10 chars")).toBeInTheDocument();
  });

  // ✅ Ensures addUser API is called and navigation happens when form is valid
  test("calls addUser and navigates when form is valid", async () => {
    addUser.mockResolvedValueOnce({});
    render(
      <MemoryRouter>
        <AddPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Alice" } });
    fireEvent.change(screen.getByLabelText("Age"), { target: { value: "30" } });
    fireEvent.change(screen.getByLabelText("City"), { target: { value: "Chennai" } });
    fireEvent.change(screen.getByLabelText("State"), { target: { value: "TN" } });
    fireEvent.change(screen.getByLabelText("Pincode"), { target: { value: "600001" } });

    fireEvent.click(screen.getByText("Add User"));

    await waitFor(() => expect(addUser).toHaveBeenCalled());
    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith("/list"));
  });

  // ✅ Ensures error alert is shown when addUser API fails
  test("shows alert when addUser fails", async () => {
    addUser.mockRejectedValueOnce(new Error("API error"));
    window.alert = jest.fn();

    render(
      <MemoryRouter>
        <AddPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Bob" } });
    fireEvent.change(screen.getByLabelText("Age"), { target: { value: "25" } });
    fireEvent.change(screen.getByLabelText("City"), { target: { value: "Delhi" } });
    fireEvent.change(screen.getByLabelText("State"), { target: { value: "DL" } });
    fireEvent.change(screen.getByLabelText("Pincode"), { target: { value: "110001" } });

    fireEvent.click(screen.getByText("Add User"));

    await waitFor(() => expect(window.alert).toHaveBeenCalledWith("Failed to add user"));
  });

  // ✅ Ensures back button calls navigate(-1)
  test("back button navigates back", () => {
    render(
      <MemoryRouter>
        <AddPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText("← Back"));
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });
});

//  What This Covers
// - Validation errors → shows all error messages when form is empty.
// - Successful submission → calls addUser and navigates to /list.
// - Failure case → shows alert when API rejects.
// - Back button → calls navigate(-1).

