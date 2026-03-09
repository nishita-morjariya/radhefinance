import React, { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function AddBonds() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    emailid: "",
    bondName: "",
    issuer: "",
    faceValue: "",
    interestRate: "",
    purchaseDate: "",
    maturityDate: "",
    quantity: "",
    paymentMode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.username || !formData.emailid) {
    Swal.fire("Required Fields", "User Name and Email are required", "warning");
    return;
  }

  if (!isValidEmail(formData.emailid)) {
    Swal.fire("Invalid Email", "Please enter a valid email address", "error");
    return;
  }

  const confirm = await Swal.fire({
    title: "Confirm Bond Details",
    text: "Are you sure you want to add this bond?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Add Bond",
  });

  if (!confirm.isConfirmed) return;

  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/bonds", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // remove if no auth required
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (res.ok) {
      Swal.fire("Success", "Bond Added Successfully!", "success");

      setFormData({
        username: "",
        emailid: "",
        bondName: "",
        issuer: "",
        faceValue: "",
        interestRate: "",
        purchaseDate: "",
        maturityDate: "",
        quantity: "",
        paymentMode: "",
      });

    } else {
      Swal.fire("Error", data.message || "Failed to add bond", "error");
    }

  } catch (error) {
    Swal.fire("Error", "Server not responding", "error");
  }
};

  return (
    <div className="p-6">
      <div className="bg-white rounded-2xl shadow-md p-8 max-w-6xl mx-auto">

        <h1 className="text-2xl font-bold text-gray-800 mb-8 border-b pb-4">
          Add Bond Investment
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <InputBox label="User Name" name="username" value={formData.username} onChange={handleChange} required />
          <InputBox label="Email ID" type="email" name="emailid" value={formData.emailid} onChange={handleChange} required />

          <InputBox label="Bond Name" name="bondName" value={formData.bondName} onChange={handleChange} />
          <InputBox label="Bond Issuer" name="issuer" value={formData.issuer} onChange={handleChange} />

          <InputBox label="Face Value" type="number" name="faceValue" value={formData.faceValue} onChange={handleChange} />
          <InputBox label="Interest Rate (%)" type="number" name="interestRate" value={formData.interestRate} onChange={handleChange} />

          <InputBox label="Purchase Date" type="date" name="purchaseDate" value={formData.purchaseDate} onChange={handleChange} />
          <InputBox label="Maturity Date" type="date" name="maturityDate" value={formData.maturityDate} onChange={handleChange} />

          <InputBox label="Quantity" type="number" name="quantity" value={formData.quantity} onChange={handleChange} />

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Payment Mode
            </label>
            <select
              name="paymentMode"
              value={formData.paymentMode}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            >
              <option value="">Select Payment Mode</option>
              <option value="Cash">Cash</option>
              <option value="Cheque">Cheque</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>

          <div className="md:col-span-2 flex justify-end mt-6">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl shadow-md transition-all duration-300 hover:scale-105"
            >
              Add Bond
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function InputBox({ label, name, value, onChange, type = "text", required = false }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
      />
    </div>
  );
}