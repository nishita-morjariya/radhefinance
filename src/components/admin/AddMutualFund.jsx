import React, { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function AddMutualFund() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userName: "",
    emailId: "",
    fundType: "",
    fundName: "",
    sipAmount: "",
    sipDate: "",
    startDate: "",
    endDate: "",
    sipFrequency: "",
    nomineeName: "",
    nomineeRelation: "",
    nomineePan: "",
    nomineedob: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.userName || !formData.emailId) {
      Swal.fire("Required Fields", "User Name and Email are required", "warning");
      return;
    }

    if (!isValidEmail(formData.emailId)) {
      Swal.fire("Invalid Email", "Please enter a valid email address", "error");
      return;
    }

    if (
      formData.startDate &&
      formData.endDate &&
      new Date(formData.endDate) < new Date(formData.startDate)
    ) {
      Swal.fire("Invalid Date", "End Date cannot be before Start Date", "error");
      return;
    }

    const confirm = await Swal.fire({
      title: "Confirm Mutual Fund Details",
      text: "Are you sure you want to add this mutual fund?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Add Mutual Fund",
    });

    if (!confirm.isConfirmed) return;

    try {
      const token = localStorage.getItem("token");

      const payload = {
        ...formData,
        sipAmount: formData.sipAmount
          ? Number(formData.sipAmount)
          : undefined,
      };

      const res = await fetch("http://localhost:5000/api/mutualfunds", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        Swal.fire("Success", "Mutual Fund Added Successfully!", "success");

        setFormData({
          userName: "",
          emailId: "",
          fundType: "",
          fundName: "",
          sipAmount: "",
          sipDate: "",
          startDate: "",
          endDate: "",
          sipFrequency: "",
          nomineeName: "",
          nomineeRelation: "",
          nomineePan: "",
          nomineedob: "",
        });

      } else {
        Swal.fire("Error", data.message || "Failed to add mutual fund", "error");
      }

    } catch (error) {
      Swal.fire("Error", "Server not responding", "error");
    }
  };

  return (
    <div className="p-6">
      <div className="bg-white rounded-2xl shadow-md p-8 max-w-6xl mx-auto">

        <h1 className="text-2xl font-bold text-gray-800 mb-8 border-b pb-4">
          Add Mutual Fund Investment
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <InputBox label="User Name" name="userName" value={formData.userName} onChange={handleChange} required />
          <InputBox label="Email ID" type="email" name="emailId" value={formData.emailId} onChange={handleChange} required />

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Fund Type
            </label>
            <select
              name="fundType"
              value={formData.fundType}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            >
              <option value="">Select Fund Type</option>
              <option>Equity Fund</option>
              <option>Debt Fund</option>
              <option>Hybrid Fund</option>
              <option>Commodity</option>
              <option>Tax Saving ELSS</option>
            </select>
          </div>

          <InputBox label="Fund Name" name="fundName" value={formData.fundName} onChange={handleChange} />
          <InputBox label="SIP Amount" type="number" name="sipAmount" value={formData.sipAmount} onChange={handleChange} />

          <InputBox label="SIP Date" type="date" name="sipDate" value={formData.sipDate} onChange={handleChange} />
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              SIP Frequency
            </label>
            <select
              name="sipFrequency"
              value={formData.sipFrequency}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            >
              <option value="">Select Frequency</option>
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
              <option>Quarterly</option>
              <option>Half-Yearly</option>
            </select>
          </div>

          <InputBox label="Start Date" type="date" name="startDate" value={formData.startDate} onChange={handleChange} />
          <InputBox label="End Date" type="date" name="endDate" value={formData.endDate} onChange={handleChange} />

          <InputBox label="Nominee Name" name="nomineeName" value={formData.nomineeName} onChange={handleChange} />
          <InputBox label="Nominee Relation" name="nomineeRelation" value={formData.nomineeRelation} onChange={handleChange} />
          <InputBox label="Nominee PAN" name="nomineePan" value={formData.nomineePan} onChange={handleChange} />
          <InputBox label="Nominee DOB" type="date" name="nomineedob" value={formData.nomineedob} onChange={handleChange} />

          <div className="md:col-span-2 flex justify-end mt-6">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl shadow-md transition-all duration-300 hover:scale-105"
            >
              Add Mutual Fund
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