import React, { useState } from "react";
import { addUser } from "../api/users";
import { useNavigate } from "react-router-dom";
import "./AddPage.css";

export default function AddPage() {
  const [form, setForm] = useState({ name:"", age:"", city:"", state:"", pincode:"" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!form.name || form.name.length < 2 || form.name.length > 100) errs.name = "Name must be 2–100 chars";
    if (!form.age || form.age < 0 || form.age > 120) errs.age = "Age must be between 0–120";
    if (!form.city) errs.city = "City required";
    if (!form.state) errs.state = "State required";
    if (!form.pincode || form.pincode.length < 4 || form.pincode.length > 10) errs.pincode = "Pincode must be 4–10 chars";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    try {
      await addUser(form);
      alert("User added successfully!");
      navigate("/list");
    } catch {
      alert("Failed to add user");
    }
  };

  return (
    <div className="add-user-container">
      <div className="header">
        <h2>Add User</h2>
        <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
      </div>

      <form onSubmit={handleSubmit} className="add-user-form">
        <div className="form-grid">
          <div>
            <label>Name</label>
            <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})}/>
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>
          <div>
            <label>Age</label>
            <input type="number" value={form.age} onChange={e => setForm({...form, age: e.target.value})}/>
            {errors.age && <p className="error-text">{errors.age}</p>}
          </div>
          <div>
            <label>City</label>
            <input type="text" value={form.city} onChange={e => setForm({...form, city: e.target.value})}/>
            {errors.city && <p className="error-text">{errors.city}</p>}
          </div>
          <div>
            <label>State</label>
            <input type="text" value={form.state} onChange={e => setForm({...form, state: e.target.value})}/>
            {errors.state && <p className="error-text">{errors.state}</p>}
          </div>
          <div>
            <label>Pincode</label>
            <input type="text" value={form.pincode} onChange={e => setForm({...form, pincode: e.target.value})}/>
            {errors.pincode && <p className="error-text">{errors.pincode}</p>}
          </div>
        </div>
        <button type="submit" className="submit-button">Add User</button>
      </form>
    </div>
  );
}