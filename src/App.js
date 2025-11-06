// Jeffin Yohannan
// 101512594
import React, { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    email: "",
    fullName: "",
    address: "",
    city: "",
    province: "",
    postalCode: ""
  });
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = {
      ...form,
      email: form.email.trim(),
      fullName: form.fullName.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      province: form.province.trim(),
      postalCode: form.postalCode.toUpperCase().replace(/\s+/g, "")
    };
    setSubmitted(cleaned);
  };

  return (
    <div className="app">
      <h1>Lab Week 10 · Data Entry Form</h1>

      <form className="card" onSubmit={handleSubmit}>
        <div className="row">
          <label htmlFor="email">Email</label>
          <input
            id="email" name="email" type="email"
            placeholder="e.g. pritesh.patel2@georgebrown.ca"
            value={form.email} onChange={handleChange} required
          />
        </div>

        <div className="row">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName" name="fullName" type="text"
            placeholder="e.g. Pritesh Patel"
            value={form.fullName} onChange={handleChange} required
          />
        </div>

        <div className="row">
          <label htmlFor="address">Address</label>
          <input
            id="address" name="address" type="text"
            placeholder="e.g. 160 Kendal Ave"
            value={form.address} onChange={handleChange} required
          />
        </div>

        <div className="row two">
          <div>
            <label htmlFor="city">City</label>
            <input
              id="city" name="city" type="text"
              placeholder="Toronto"
              value={form.city} onChange={handleChange} required
            />
          </div>

          <div>
            <label htmlFor="province">Province</label>
            <select
              id="province" name="province"
              value={form.province} onChange={handleChange} required
            >
              <option value="">-- Select --</option>
              <option>Ontario</option>
              <option>Quebec</option>
              <option>British Columbia</option>
              <option>Alberta</option>
              <option>Manitoba</option>
              <option>Saskatchewan</option>
              <option>Nova Scotia</option>
              <option>New Brunswick</option>
              <option>Newfoundland and Labrador</option>
              <option>Prince Edward Island</option>
              <option>Yukon</option>
              <option>Northwest Territories</option>
              <option>Nunavut</option>
            </select>
          </div>
        </div>

        <div className="row">
          <label htmlFor="postalCode">Postal Code</label>
          <input
            id="postalCode" name="postalCode" type="text"
            placeholder="e.g. M5R 1M3"
            value={form.postalCode} onChange={handleChange}
            pattern="^[A-Za-z]\d[A-Za-z][ ]?\d[A-Za-z]\d$"
            title="Use Canadian postal code format: A1A 1A1"
            required
          />
        </div>

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <>
          <h2>Submitted Data</h2>
          <div className="card output">
            <p><strong>Email:</strong> {submitted.email}</p>
            <p><strong>Full Name:</strong> {submitted.fullName}</p>
            <p><strong>Address:</strong> {submitted.address}</p>
            <p><strong>City:</strong> {submitted.city}</p>
            <p><strong>Province:</strong> {submitted.province}</p>
            <p>
              <strong>Postal Code:</strong>{" "}
              {submitted.postalCode.length === 6
                ? `${submitted.postalCode.slice(0,3)} ${submitted.postalCode.slice(3)}`
                : submitted.postalCode}
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
