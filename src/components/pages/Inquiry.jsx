import React, { useState } from "react";

export default function Inquiry({ closeModal }) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    phone: "",
    address: "",
    city: "",
    service: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const res = await fetch("http://localhost:5000/api/inquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (data.success) {

      localStorage.setItem("inquirySubmitted", "true");

      alert("Inquiry submitted successfully!");

      closeModal();
    }

  } catch (error) {

    console.error(error);
    alert("Something went wrong");

  }
};

  return (
    <>
      <h2 className="text-2xl font-bold text-center mb-6">
        Inquiry Form
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border rounded-md px-4 py-2"
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border rounded-md px-4 py-2"
        />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
          className="w-full border rounded-md px-4 py-2"
        />

        <input
          type="tel"
          name="phone"
          placeholder="Enter Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full border rounded-md px-4 py-2"
        />

        <textarea
          name="address"
          placeholder="Enter Address"
          value={formData.address}
          onChange={handleChange}
          className="w-full border rounded-md px-4 py-2"
        />

        <input
          type="text"
          name="city"
          placeholder="Enter City"
          value={formData.city}
          onChange={handleChange}
          className="w-full border rounded-md px-4 py-2"
        />

        {/* Services Dropdown */}
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
          className="w-full border rounded-md px-4 py-2"
        >
          <option value="">Select Service</option>
          <option value="Loan">Loan</option>
          <option value="Life Insurance">Life Insurance</option>
          <option value="Health Insurance">Health Insurance</option>
          <option value="Mutual Fund">Mutual Fund</option>
          <option value="HR Services">HR Services</option>
        </select>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
        >
          Submit Inquiry
        </button>

      </form>
    </>
  );
}