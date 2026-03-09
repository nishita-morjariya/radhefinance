import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FaHome, FaBuilding, FaFileContract, FaPlusCircle } from "react-icons/fa";

export default function MortgageLoans() {
  const navigate = useNavigate();

  const mortgageTypes = [
    {
      icon: <FaHome />,
      title: "Loan Against Residential Property",
      desc: "Get a high-value loan by mortgaging your self-occupied or rented residential property with flexible repayment options."
    },
    {
      icon: <FaBuilding />,
      title: "Loan Against Commercial Property",
      desc: "Use your commercial property to raise funds for business expansion or personal needs with competitive rates."
    },
    {
      icon: <FaFileContract />,
      title: "Lease Rental Discounting",
      desc: "Avail a loan based on rentals received from leased commercial properties, ensuring predictable cash flow."
    },
    {
      icon: <FaPlusCircle />,
      title: "Top-Up on Existing Mortgage Loan",
      desc: "Get additional funds on your existing mortgage loan at attractive rates to meet urgent financial requirements."
    }
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: "Mortgage Loans",
    description: "Mortgage loans allow you to borrow against your residential or commercial property, including lease rental discounting and top-up loans.",
    provider: {
      "@type": "Organization",
      name: "Kakkad Financial Services"
    },
    productType: "Mortgage Loan",
    audience: {
      "@type": "Audience",
      audienceType: "Property Owners and Investors"
    }
  };

  return (
    <>
      <Helmet>
        <title>Mortgage Loans | Loan Against Property</title>
        <meta
          name="description"
          content="Secure funds by mortgaging your residential or commercial property. Options include Lease Rental Discounting and Top-Up Loans with flexible repayment plans."
        />
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      </Helmet>

      <section className="bg-gradient-to-b from-blue-200 to-blue-400 text-blue-900 min-h-screen py-12 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-red-600 hover:text-red-500 mb-6 font-medium"
          >
            ← Back
          </button>

          {/* Header */}
          <div className="text-center mb-14">
            <h1 className="text-4xl font-bold mb-4">Mortgage Loans</h1>
            <p className="text-lg max-w-3xl mx-auto">
              Secure funds by pledging your property. We offer flexible repayment options, quick approvals, and tailored solutions to meet your financial needs.
            </p>
          </div>

          {/* Mortgage Types */}
          <div className="grid sm:grid-cols-2 gap-8 mb-16">
            {mortgageTypes.map((loan, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-2"
              >
                <div className="text-4xl text-blue-600 mb-4 animate-pulse">
                  {loan.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{loan.title}</h3>
                <p className="text-gray-700">{loan.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link
              to="/contact"
              className="bg-blue-700 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-800 transition"
            >
              Apply for a Mortgage Loan
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}