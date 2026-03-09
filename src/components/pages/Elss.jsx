import React from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Elss() {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-gradient-to-b from-blue-200 to-blue-400 text-blue-900 py-12 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-red-600 hover:text-red-500 mb-6 font-medium"
        >
          ← Back
        </button>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-4">
          ELSS (Equity Linked Saving Scheme)
        </h1>

        {/* Description */}
        <p className="text-lg mb-8 max-w-3xl">
          ELSS funds are tax-saving mutual funds that invest primarily in equities. 
          They offer the dual benefit of wealth creation and tax deduction under 
          Section 80C of the Income Tax Act.
        </p>

        {/* Features */}
        <div className="space-y-5">
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">Key Features:</h3>

            <ul className="list-disc ml-6 space-y-2">
              <li>Tax deduction up to ₹1.5 lakh under Section 80C</li>
              <li>Shortest lock-in period of 3 years among tax-saving options</li>
              <li>High long-term growth potential through equity investments</li>
              <li>Suitable for investors looking for tax savings and wealth creation</li>
              <li>Professionally managed diversified portfolio</li>
            </ul>
          </div>

          {/* CTA */}
          <Link
            to="/contact"
            className="bg-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 transition duration-200"
          >
            Get a Quote
          </Link>
        </div>

      </div>
    </section>
  );
}