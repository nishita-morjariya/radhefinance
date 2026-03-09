import React, { useEffect, useState } from "react";

export default function ViewInquiry() {

  const [inquiries, setInquiries] = useState([]);

  const loadInquiries = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/inquiries", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setInquiries(data.data);
      }

    } catch (error) {
      console.error("Error fetching inquiries:", error);
    }
  };

  useEffect(() => {
    loadInquiries();
  }, []);


  // 🗑 Delete Inquiry
  const deleteInquiry = async (id) => {

    if (!window.confirm("Are you sure you want to delete this inquiry?")) {
      return;
    }

    try {

      const token = localStorage.getItem("token");

      const res = await fetch(`http://localhost:5000/api/inquiries/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        alert("Inquiry deleted successfully");
        loadInquiries(); // refresh table
      }

    } catch (error) {
      console.error("Error deleting inquiry:", error);
    }
  };


  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold mb-6">
        Inquiry List
      </h2>

      <div className="overflow-x-auto">

        <table className="min-w-full border border-gray-300">

          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Age</th>
              <th className="border px-4 py-2">Phone</th>
              <th className="border px-4 py-2">City</th>
              <th className="border px-4 py-2">Service</th>
              <th className="border px-4 py-2">Date</th>
              <th className="border px-4 py-2">Action</th>
            </tr>
          </thead>

          <tbody>

            {inquiries.length > 0 ? (
              inquiries.map((item) => (

                <tr key={item._id} className="text-center">

                  <td className="border px-4 py-2">{item.name}</td>
                  <td className="border px-4 py-2">{item.email}</td>
                  <td className="border px-4 py-2">{item.age}</td>
                  <td className="border px-4 py-2">{item.phone}</td>
                  <td className="border px-4 py-2">{item.city}</td>
                  <td className="border px-4 py-2">{item.service}</td>
                  <td className="border px-4 py-2">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>

                  <td className="border px-4 py-2">

                    <button
                      onClick={() => deleteInquiry(item._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))
            ) : (

              <tr>
                <td colSpan="8" className="text-center py-4">
                  No inquiries found
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}