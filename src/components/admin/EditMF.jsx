import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate, useParams } from "react-router-dom";

export default function EditMF() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(true);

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

  // 🔐 Redirect if no token
  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  // 🔹 Fetch Mutual Fund By ID
  useEffect(() => {
    const fetchMF = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/mutualfunds/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load data");
        }

        setFormData({
          userName: data.userName || "",
          emailId: data.emailId || "",
          fundType: data.fundType || "",
          fundName: data.fundName || "",
          sipAmount: data.sipAmount || "",
          sipDate: data.sipDate?.split("T")[0] || "",
          startDate: data.startDate?.split("T")[0] || "",
          endDate: data.endDate?.split("T")[0] || "",
          sipFrequency: data.sipFrequency || "",
          nomineeName: data.nomineeName || "",
          nomineeRelation: data.nomineeRelation || "",
          nomineePan: data.nomineePan || "",
          nomineedob: data.nomineedob?.split("T")[0] || "",
        });

      } catch (error) {
        Swal.fire("Error", error.message, "error");
        navigate("/admin/viewmutualfunds");
      } finally {
        setLoading(false);
      }
    };

    fetchMF();
  }, [id, token, navigate]);

  // 🔹 Handle Change
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // 🔹 Update Handler
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!formData.userName || !formData.emailId) {
      Swal.fire("Required Fields", "Username and Email are required", "warning");
      return;
    }

    try {
      const payload = {
        ...formData,
        sipAmount: formData.sipAmount
          ? Number(formData.sipAmount)
          : undefined,
      };

      const res = await fetch(
        `http://localhost:5000/api/mutualfunds/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Update failed");
      }

      Swal.fire("Success", "Mutual Fund Updated Successfully!", "success");
      navigate("/admin/viewmutualfunds");

    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg font-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="bg-white rounded-2xl shadow-md p-8 max-w-6xl mx-auto">

        <h1 className="text-2xl font-bold text-gray-800 mb-8 border-b pb-4">
          Edit Mutual Fund Investment
        </h1>

        <form
          onSubmit={handleUpdate}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <InputBox label="User Name" name="userName" value={formData.userName} onChange={handleChange} required />
          <InputBox label="Email ID" type="email" name="emailId" value={formData.emailId} onChange={handleChange} required />

          <SelectBox label="Fund Type" name="fundType" value={formData.fundType} onChange={handleChange}>
            <option value="">Select Fund Type</option>
            <option>Equity Fund</option>
            <option>Debt Fund</option>
            <option>Hybrid Fund</option>
            <option>Commodity</option>
            <option>Tax Saving ELSS</option>
          </SelectBox>

          <InputBox label="Fund Name" name="fundName" value={formData.fundName} onChange={handleChange} />
          <InputBox label="SIP Amount" type="number" name="sipAmount" value={formData.sipAmount} onChange={handleChange} />
          <InputBox label="SIP Date" type="date" name="sipDate" value={formData.sipDate} onChange={handleChange} />

          <SelectBox label="SIP Frequency" name="sipFrequency" value={formData.sipFrequency} onChange={handleChange}>
            <option value="">Select Frequency</option>
            <option>Daily</option>
            <option>Weekly</option>
            <option>Monthly</option>
            <option>Quarterly</option>
            <option>Half-Yearly</option>
          </SelectBox>

          <InputBox label="Start Date" type="date" name="startDate" value={formData.startDate} onChange={handleChange} />
          <InputBox label="End Date" type="date" name="endDate" value={formData.endDate} onChange={handleChange} />
          <InputBox label="Nominee Name" name="nomineeName" value={formData.nomineeName} onChange={handleChange} />
          <InputBox label="Nominee Relation" name="nomineeRelation" value={formData.nomineeRelation} onChange={handleChange} />
          <InputBox label="Nominee PAN" name="nomineePan" value={formData.nomineePan} onChange={handleChange} />
          <InputBox label="Nominee DOB" type="date" name="nomineedob" value={formData.nomineedob} onChange={handleChange} />

          <div className="md:col-span-2 flex justify-end mt-6">
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl shadow-md transition-all"
            >
              Update Mutual Fund
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* 🔹 Reusable Components */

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

function SelectBox({ label, name, value, onChange, children }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
      >
        {children}
      </select>
    </div>
  );
}