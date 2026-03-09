import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function ViewBonds() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  const loadData = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/bonds", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 401) {
        Swal.fire("Session Expired", "Please login again", "error");
        navigate("/login");
        return;
      }

      const result = await res.json();

      if (Array.isArray(result)) {
        setData(result);
      } else {
        setData([]); // fallback safety
      }

    } catch (err) {
      Swal.fire("Error", "Unable to fetch Bond records.", "error");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteBond = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This record will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await fetch(`http://localhost:5000/api/bonds/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (res.ok) {
        Swal.fire("Deleted!", "Record removed.", "success");
        loadData();
      } else {
        Swal.fire("Error", "Delete failed", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Server error", "error");
    }
  };

  const filtered = Array.isArray(data)
    ? data.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    : [];

  return (
    <div className="p-6">
      <div className="bg-white rounded-2xl shadow-md p-6">

        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-2xl font-bold text-gray-800">
            Bond Records
          </h1>

          <input
            type="text"
            placeholder="Search bonds..."
            className="w-full md:w-80 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto rounded-xl border">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Email</th>
                <th className="p-4">Bond</th>
                <th className="p-4">Issuer</th>
                <th className="p-4">Face Value</th>
                <th className="p-4">Interest</th>
                <th className="p-4">Quantity</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <tr
                    key={item._id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-4">{item.username}</td>
                    <td className="p-4">{item.emailid}</td>
                    <td className="p-4 font-medium">{item.bondName}</td>
                    <td className="p-4">{item.issuer}</td>
                    <td className="p-4">₹{item.faceValue}</td>
                    <td className="p-4">{item.interestRate}%</td>
                    <td className="p-4">{item.quantity}</td>

                    <td className="p-4 text-center space-x-2">
                      <button
                        onClick={() =>
                          navigate(`/admin/editbond/${item._id}`)
                        }
                        className="px-4 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteBond(item._id)}
                        className="px-4 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="text-center p-6 text-gray-400">
                    No Bond Records Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}