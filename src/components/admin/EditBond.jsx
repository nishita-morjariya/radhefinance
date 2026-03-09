import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate, useParams } from "react-router-dom";

export default function EditBond() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [loading, setLoading] = useState(false);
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

  // ✅ FETCH DATA FROM SAME API USING ID
  useEffect(() => {
    if (!id) return;

    const fetchBond = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/bonds/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (res.status === 401) {
          Swal.fire("Session Expired", "Please login again", "error");
          navigate("/login");
          return;
        }

        if (!res.ok) throw new Error();

        const response = await res.json();
        const data = response.data || response; 

        setFormData({
  username: data.username || "",
  emailid: data.emailid || "",
  bondName: data.bondName || "",
  issuer: data.issuer || "",
  faceValue: data.faceValue || "",
  interestRate: data.interestRate || "",
  purchaseDate: data.purchaseDate
    ? data.purchaseDate.substring(0, 10)
    : "",
  maturityDate: data.maturityDate
    ? data.maturityDate.substring(0, 10)
    : "",
  quantity: data.quantity || "",
  paymentMode: data.paymentMode || "",
});

      } catch (err) {
        Swal.fire("Error", "Bond not found", "error");
        navigate("/admin/viewbonds");
      }
    };

    fetchBond();
  }, [id, navigate]);

  // ✅ HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // ✅ UPDATE SAME RECORD USING PUT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.emailid) {
      Swal.fire("Required Fields", "User Name and Email ID required", "warning");
      return;
    }

    if (!isValidEmail(formData.emailid)) {
      Swal.fire("Invalid Email", "Enter valid email", "error");
      return;
    }

    const confirm = await Swal.fire({
      title: "Confirm Update?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Update",
    });

    if (!confirm.isConfirmed) return;

    setLoading(true);

    try {
      const res = await fetch(`http://localhost:5000/api/bonds/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(formData),
      });

      if (res.status === 401) {
        Swal.fire("Session Expired", "Please login again", "error");
        navigate("/login");
        return;
      }

      if (!res.ok) throw new Error();

      Swal.fire({
        icon: "success",
        title: "Bond Updated Successfully!",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/admin/viewbonds");

    } catch (error) {
      Swal.fire("Error", "Update failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-xl p-8 max-w-4xl w-full">

        <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Edit Bond Investment
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >

          <InputBox label="User Name" name="username" value={formData.username} onChange={handleChange} required />
          <InputBox label="Email ID" type="email" name="emailid" value={formData.emailid} onChange={handleChange} required />

          <InputBox label="Bond Name" name="bondName" value={formData.bondName} onChange={handleChange} />
          <InputBox label="Issuer" name="issuer" value={formData.issuer} onChange={handleChange} />

          <InputBox label="Face Value" type="number" name="faceValue" value={formData.faceValue} onChange={handleChange} />
          <InputBox label="Interest Rate" type="number" name="interestRate" value={formData.interestRate} onChange={handleChange} />

          <InputBox label="Purchase Date" type="date" name="purchaseDate" value={formData.purchaseDate} onChange={handleChange} />
          <InputBox label="Maturity Date" type="date" name="maturityDate" value={formData.maturityDate} onChange={handleChange} />

          <InputBox label="Quantity" type="number" name="quantity" value={formData.quantity} onChange={handleChange} />

          <div className="md:col-span-2">
            <label className="font-semibold">Payment Mode</label>
            <select
              name="paymentMode"
              value={formData.paymentMode}
              onChange={handleChange}
              className="w-full border p-2 rounded-md mt-1"
            >
              <option value="">Select Mode</option>
              <option value="Cash">Cash</option>
              <option value="Cheque">Cheque</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>

          <div className="md:col-span-2 flex justify-center mt-6">
            <button
              type="submit"
              disabled={loading}
              className={`px-6 py-3 rounded-lg text-white font-semibold ${loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-700 hover:bg-blue-800"
                }`}
            >
              {loading ? "Updating..." : "Update Bond"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

function InputBox({ label, name, value, onChange, type = "text", required }) {
  return (
    <div>
      <label className="font-semibold">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value || ""}
        onChange={onChange}
        required={required}
        className="w-full border p-2 rounded-md mt-1"
      />
    </div>
  );
}