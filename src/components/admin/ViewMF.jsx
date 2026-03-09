import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function ViewMF() {
  const navigate = useNavigate();
  const [mutualFunds, setMutualFunds] = useState([]);
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");

  // 🔹 Load All Mutual Funds
 const loadData = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const res = await fetch("http://localhost:5000/api/mutualfunds", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await res.json();

    if (!res.ok) {
      console.log("API Error:", result);
      setMutualFunds([]); // prevent crash
      return;
    }

    // Ensure always array
    setMutualFunds(Array.isArray(result.mutualFunds) ? result.mutualFunds : []);

  } catch (err) {
    console.error("Fetch error:", err);
    setMutualFunds([]);
  }
};

  useEffect(() => {
    loadData();
  }, []);

  // 🔹 Delete Mutual Fund
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This Mutual Fund will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await fetch(`http://localhost:5000/api/mutualfunds/${id}`, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          Swal.fire("Deleted!", "Mutual Fund removed", "success");
          loadData();
        } catch {
          Swal.fire("Error", "Delete failed", "error");
        }
      }
    });
  };

  // 🔹 Search Filter
  // 🔹 Safe Search Filter (Crash Proof)
const filtered = Array.isArray(mutualFunds)
  ? mutualFunds.filter((mf) =>
      Object.values(mf || {})
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  : [];
  return (
    <div className="p-6 min-h-screen bg-gray-100">

      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        All Mutual Fund Records
      </h1>

      {/* Search */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search by user, fund, email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-1/2 p-3 border rounded-lg"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="min-w-full bg-white rounded-xl">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="p-3">User</th>
              <th className="p-3">Email</th>
              <th className="p-3">Fund Name</th>
              <th className="p-3">SIP Amount</th>
              <th className="p-3">Frequency</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length > 0 ? (
              filtered.map((mf) => (
                <tr key={mf._id} className="text-center border-b hover:bg-gray-100">
                  <td className="p-3">{mf.userName}</td>
                  <td className="p-3">{mf.emailId}</td>
                  <td className="p-3">{mf.fundName}</td>
                  <td className="p-3">₹{mf.sipAmount || "-"}</td>
                  <td className="p-3">{mf.sipFrequency || "-"}</td>

                  <td className="p-3">
                    <button
                      onClick={() => navigate(`/admin/editmf/${mf._id}`)}
                      className="bg-green-600 text-white px-3 py-1 rounded mr-2"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(mf._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="p-4 text-gray-500">
                  No Mutual Funds Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}