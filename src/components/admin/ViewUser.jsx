import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function ViewUser() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  // Load users (Admin Only)
  const loadUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const res = await fetch("http://localhost:5000/api/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 403) {
        Swal.fire("Access Denied", "Admin only access", "error");
        navigate("/");
        return;
      }

      const data = await res.json();

      if (data.success) {
        setUsers(data.users);
      } else {
        Swal.fire("Error", "Failed to load users", "error");
      }

    } catch (error) {
      Swal.fire("Error", "Server error while loading users", "error");
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // Delete user (Admin Only)
  const deleteUser = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This user will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const token = localStorage.getItem("token");

          const res = await fetch(
            `http://localhost:5000/api/user/${id}`,
            {
              method: "DELETE",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          const data = await res.json();

          if (data.success) {
            Swal.fire("Deleted!", "User removed successfully.", "success");
            loadUsers();
          } else {
            Swal.fire("Error", data.message, "error");
          }

        } catch {
          Swal.fire("Error", "Failed to delete user", "error");
        }
      }
    });
  };
// Reset user password (Admin Only)
  const resetPassword = (id) => {
  Swal.fire({
    title: "Reset Password",
    input: "password",
    inputLabel: "Enter new temporary password",
    inputPlaceholder: "Minimum 6 characters",
    showCancelButton: true,
    confirmButtonText: "Reset",
    confirmButtonColor: "#f59e0b",
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          `http://localhost:5000/api/user/${id}/reset-password`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              newPassword: result.value,
            }),
          }
        );

        const data = await res.json();

        if (data.success) {
          Swal.fire("Success", "Password reset successfully", "success");
        } else {
          Swal.fire("Error", data.message, "error");
        }

      } catch {
        Swal.fire("Error", "Failed to reset password", "error");
      }
    }
  });
};
  // Search filter (No password exposed)
  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold text-blue-800 mb-6">
        Users List
      </h1>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name or email..."
          className="w-full md:w-1/2 p-3 border rounded-lg shadow-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto shadow-lg rounded-lg bg-white">
        <table className="min-w-full">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="p-3 text-left">#</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user, index) => (
                <tr key={user._id} className="border-b hover:bg-gray-100">
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3">{user.name}</td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3 capitalize">{user.role}</td>

                  <td className="p-3 text-center">
                   <button  onClick={() => resetPassword(user._id)}
  className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600 transition"
>
  Reset Password
</button>

                    <button
                      onClick={() => deleteUser(user._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-6 text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}