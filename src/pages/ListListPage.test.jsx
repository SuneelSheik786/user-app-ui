import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import ListPage from "./ListPage";
import { getUsers } from "../api/users";

// Mock the API
jest.mock("../api/users");

describe("ListPage", () => {
  // ✅ Ensures loading state is shown initially
  test("shows loading message while fetching users", () => {
    getUsers.mockReturnValue(new Promise(() => {})); // never resolves
    render(<ListPage />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  // ✅ Ensures error message is shown when API fails
  test("shows error message when API call fails", async () => {
    getUsers.mockRejectedValueOnce(new Error("API error"));
    render(<ListPage />);
    await waitFor(() => expect(screen.getByText("Failed to load users")).toBeInTheDocument());
  });

  // ✅ Ensures 'No users found' message is shown when API returns empty list
  test("shows no users message when list is empty", async () => {
    getUsers.mockResolvedValueOnce({ data: [] });
    render(<ListPage />);
    await waitFor(() => expect(screen.getByText("No users found.")).toBeInTheDocument());
  });

  // ✅ Ensures user table is rendered with data when API returns users
  test("renders user table with data", async () => {
    getUsers.mockResolvedValueOnce({
      data: [
        { id: 1, name: "Alice", age: 30, city: "Chennai", state: "TN", pincode: "600001" },
        { id: 2, name: "Bob", age: 25, city: "Delhi", state: "DL", pincode: "110001" }
      ]
    });

    render(<ListPage />);

    // Wait for table rows to appear
    await waitFor(() => {
      expect(screen.getByText("Alice")).toBeInTheDocument();
      expect(screen.getByText("Bob")).toBeInTheDocument();
    });

    // Verify table headers exist
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Age")).toBeInTheDocument();
    expect(screen.getByText("City")).toBeInTheDocument();
    expect(screen.getByText("State")).toBeInTheDocument();
    expect(screen.getByText("Pincode")).toBeInTheDocument();
  });
});


//  What This Covers
// - Loading state → shows "Loading..." before API resolves.
// - Error state → shows "Failed to load users" when API rejects.
// - Empty state → shows "No users found." when API returns empty list.
// - Success state → renders table with user data and headers