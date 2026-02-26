import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ListPage from "./pages/ListPage";
import AddPage from "./pages/AddPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-600 text-white px-4 py-3 flex space-x-4">
          <Link to="/list" className="hover:underline">List</Link>
          <Link to="/add" className="hover:underline">Add</Link>
        </nav>
        <main className="p-6">
          <Routes>
            <Route path="/" element={<ListPage />} />
            <Route path="/list" element={<ListPage />} />
            <Route path="/add" element={<AddPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}