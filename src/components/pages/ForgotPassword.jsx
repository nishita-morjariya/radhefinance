import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      Swal.fire({
        icon: "warning",
        title: "Missing Email",
        text: "Please enter your email address"
      });
      return;
    }

    try {

      setLoading(true);

      const res = await fetch("http://localhost:5000/api/user/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      Swal.fire({
        icon: "success",
        title: "Email Sent",
        text: "Password reset link has been sent to your email"
      });

      setEmail("");

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message
      });

    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">

      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md relative">

        {/* Back Button */}
        <button
          onClick={() => navigate("/login")}
          className="absolute top-4 left-4 bg-gray-600 text-white px-4 py-1 rounded hover:bg-gray-700 transition text-sm"
        >
          ⬅ Back
        </button>

        <h2 className="text-2xl font-bold mb-6 text-center text-blue-950 mt-4">
          Forgot Password
        </h2>

        <p className="text-center text-gray-500 mb-6 text-sm">
          Enter your email address and we will send you a link to reset your password.
        </p>

        <form onSubmit={handleSubmit}>

          {/* Email Input */}
          <div className="mb-6">

            <label className="block text-gray-700 mb-2 font-medium">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg 
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 px-4 rounded-lg font-semibold text-white transition duration-200 
            ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-950 hover:bg-green-500"}`}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

        </form>

      </div>

    </div>
  );
}