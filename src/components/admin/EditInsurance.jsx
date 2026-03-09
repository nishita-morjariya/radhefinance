import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate, useParams } from "react-router-dom";

export default function EditInsurance() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userName: "",
    emailId: "",
    companyName: "",
    policyName: "",
    policyNumber: "",
    sumInsurance: "",
    premiumAmount: "",
    startDate: "",
    renewalDate: "",
    paymentMode: "",
    documents: {
      panCard: "",
      aadharCard: "",
      chequeCopy: "",
    },
  });

  const [files, setFiles] = useState({
    panCard: null,
    aadharCard: null,
    chequeCopy: null,
  });

  const API = "http://localhost:5000/api/lifeinsurance";

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    loadInsurance();
  }, []);

  const loadInsurance = async () => {
    try {
      const res = await fetch(`${API}/${id}`);
      const data = await res.json();

      if (!res.ok) throw new Error();

      setFormData({
        ...data,
        documents: data.documents || {},
      });
    } catch (error) {
      Swal.fire("Error", "Unable to load record", "error");
    }
  };

  /* ================= HANDLE INPUT ================= */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setFiles({
      ...files,
      [e.target.name]: e.target.files[0],
    });
  };

  /* ================= FILE TO BASE64 ================= */

  const convertBase64 = (file) =>
    new Promise((resolve, reject) => {
      if (!file) return resolve(null);

      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  /* ================= SUBMIT ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    Swal.fire({
      title: "Updating Insurance...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    try {
      const updatedDocs = {
        panCard: files.panCard
          ? await convertBase64(files.panCard)
          : formData.documents?.panCard,

        aadharCard: files.aadharCard
          ? await convertBase64(files.aadharCard)
          : formData.documents?.aadharCard,

        chequeCopy: files.chequeCopy
          ? await convertBase64(files.chequeCopy)
          : formData.documents?.chequeCopy,
      };

      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          documents: updatedDocs,
        }),
      });

      if (!res.ok) throw new Error();

      Swal.close();

      await Swal.fire({
        icon: "success",
        title: "Insurance Updated Successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/admin/viewlifeinsurance");
    } catch (error) {
      Swal.close();

      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Something went wrong",
      });
    }
  };

  /* ================= UI ================= */

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-3xl">

        <h2 className="text-2xl font-bold text-center text-blue-800 mb-6">
          Edit Life Insurance
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

          <Input label="User Name" name="userName" value={formData.userName} onChange={handleChange}/>
          <Input label="Email" name="emailId" value={formData.emailId} onChange={handleChange}/>
          <Input label="Company Name" name="companyName" value={formData.companyName} onChange={handleChange}/>
          <Input label="Policy Name" name="policyName" value={formData.policyName} onChange={handleChange}/>
          <Input label="Policy Number" name="policyNumber" value={formData.policyNumber} onChange={handleChange}/>
          <Input label="Sum Insured" name="sumInsurance" value={formData.sumInsurance} onChange={handleChange}/>
          <Input label="Premium Amount" name="premiumAmount" value={formData.premiumAmount} onChange={handleChange}/>
          <Input type="date" label="Start Date" name="startDate" value={formData.startDate} onChange={handleChange}/>
          <Input type="date" label="Renewal Date" name="renewalDate" value={formData.renewalDate} onChange={handleChange}/>

          {/* Payment Mode */}
          <div className="col-span-2">
            <label className="font-semibold">Payment Mode</label>

            <select
              name="paymentMode"
              value={formData.paymentMode}
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1"
            >
              <option value="">Select</option>
              <option>ECS</option>
              <option>Cheque</option>
            </select>
          </div>

          {/* Uploads */}

          <FileInput label="Upload PAN Card" name="panCard" onChange={handleFileChange}/>
          <FileInput label="Upload Aadhaar Card" name="aadharCard" onChange={handleFileChange}/>
          <FileInput label="Upload Cheque Copy" name="chequeCopy" onChange={handleFileChange}/>

          {/* Preview */}

          <DocumentPreview title="PAN Card" file={formData.documents?.panCard}/>
          <DocumentPreview title="Aadhaar Card" file={formData.documents?.aadharCard}/>
          <DocumentPreview title="Cheque Copy" file={formData.documents?.chequeCopy}/>

          {/* Submit */}

          <div className="col-span-2 text-center mt-4">
            <button className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800">
              Update Insurance
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

/* ================= INPUT COMPONENT ================= */

function Input({ label, name, value, onChange, type="text" }) {
  return (
    <div>
      <label className="font-semibold">{label}</label>

      <input
        type={type}
        name={name}
        value={value || ""}
        onChange={onChange}
        className="w-full border p-2 rounded mt-1"
      />
    </div>
  );
}

/* ================= FILE INPUT ================= */

function FileInput({ label, name, onChange }) {
  return (
    <div>
      <label className="font-semibold">{label}</label>

      <input
        type="file"
        name={name}
        accept="image/*"
        onChange={onChange}
        className="w-full border p-2 rounded mt-1"
      />
    </div>
  );
}

/* ================= DOCUMENT PREVIEW ================= */

function DocumentPreview({ title, file }) {
  if (!file) return null;

  return (
    <div className="mt-4 border rounded p-3 col-span-2">

      <p className="font-semibold">{title}</p>

      <img
        src={file}
        alt={title}
        className="w-40 mt-2 border rounded cursor-pointer hover:scale-105 transition"
        onClick={() => window.open(file, "_blank")}
      />

      <p className="text-blue-600 text-sm mt-1">
        Click image to open full screen
      </p>

    </div>
  );
}