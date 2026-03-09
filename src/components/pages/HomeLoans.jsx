import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FaHome, FaBuilding, FaTools, FaRulerCombined } from "react-icons/fa";

export default function HomeLoans() {
  const navigate = useNavigate();

  const loanTypes = [
    {
      icon: <FaHome />,
      title: "Home Purchase Loan",
      desc: "Finance the purchase of your dream home with flexible EMIs and attractive interest rates."
    },
    {
      icon: <FaBuilding />,
      title: "Home Construction Loan",
      desc: "Build your house as per your plans with easy documentation and high loan eligibility."
    },
    {
      icon: <FaTools />,
      title: "Home Renovation Loan",
      desc: "Upgrade or renovate your home with quick processing and minimal paperwork."
    },
    {
      icon: <FaRulerCombined />,
      title: "Home Extension Loan",
      desc: "Extend or expand your house conveniently with budget-friendly loan options."
    }
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: "Home Loans",
    description: "Explore various home loan options including purchase, construction, renovation, and extension loans with flexible terms and low interest rates.",
    provider: {
      "@type": "Organization",
      name: "Kakkad Financial Services"
    },
    productType: "Home Loan",
    audience: {
      "@type": "Audience",
      audienceType: "Home Buyers"
    }
  };

  return (
    <>
      <Helmet>
        <title>Home Loans | Buy, Build or Renovate Your Home</title>
        <meta
          name="description"
          content="Get expert guidance on home loans for purchasing, constructing, renovating, or extending your home. Flexible EMIs and attractive interest rates available."
        />
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      </Helmet>

      <section className="bg-gradient-to-b from-blue-100 to-blue-300 text-blue-900 min-h-screen py-12 px-6">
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
            <h1 className="text-4xl font-bold mb-4">Home Loans</h1>
            <p className="text-lg max-w-3xl mx-auto">
              Choose from a variety of home loan options designed to help you buy, build, renovate, or extend your dream home with ease.
            </p>
          </div>

          {/* Loan Types */}
          <div className="grid sm:grid-cols-2 gap-8 mb-16">
            {loanTypes.map((loan, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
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
              Get a Free Consultation
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}