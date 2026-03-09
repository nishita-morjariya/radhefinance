import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FaUniversity, FaBuilding, FaSave, FaUserAlt } from "react-icons/fa";

export default function FixedDeposit() {
  const navigate = useNavigate();

  const fdTypes = [
    {
      icon: <FaUniversity />,
      title: "Bank Fixed Deposit",
      desc: "Earn guaranteed returns with flexible tenure options and high safety, ideal for conservative investors."
    },
    {
      icon: <FaBuilding />,
      title: "Company FD",
      desc: "Get higher interest rates from trusted NBFCs and corporates while enjoying secure investment options."
    },
    {
      icon: <FaSave />,
      title: "Tax-Saving FD",
      desc: "Save taxes under Section 80C with a 5-year lock-in period while earning attractive interest rates."
    },
    {
      icon: <FaUserAlt />,
      title: "Senior Citizen FD",
      desc: "Special higher interest rates designed for senior citizens to ensure safe and stable returns."
    }
  ];

  const benefits = [
    "Guaranteed returns with fixed interest rates",
    "Flexible tenure options from 6 months to 10 years",
    "Low-risk investment suitable for all age groups",
    "Tax-saving options for long-term planning",
    "Easy to open and manage with online banking"
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: "Fixed Deposit",
    description: "Invest in secure Fixed Deposits with guaranteed returns, flexible tenure options, and tax-saving benefits.",
    provider: {
      "@type": "Organization",
      name: "Kakkad Financial Services"
    },
    productType: "Fixed Deposit",
    audience: {
      "@type": "Audience",
      audienceType: "Individual Investors"
    }
  };

  return (
    <>
      <Helmet>
        <title>Fixed Deposit Plans | Secure & Guaranteed Returns</title>
        <meta
          name="description"
          content="Invest in Fixed Deposits (FDs) for guaranteed returns, flexible tenure options, tax-saving FDs, and senior citizen benefits. Secure your financial future today."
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
            <h1 className="text-4xl font-bold mb-4">Fixed Deposit (FD)</h1>
            <p className="text-lg max-w-3xl mx-auto">
              Invest in secure and guaranteed-return Fixed Deposits with attractive interest rates. Choose the type of FD that best fits your financial goals.
            </p>
          </div>

          {/* FD Types */}
          <div className="grid sm:grid-cols-2 gap-8 mb-16">
            {fdTypes.map((fd, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-2"
              >
                <div className="text-4xl text-blue-600 mb-4 animate-pulse">
                  {fd.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{fd.title}</h3>
                <p className="text-gray-700">{fd.desc}</p>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="bg-white p-6 rounded-xl shadow-md mb-16">
            <h2 className="text-2xl font-semibold mb-4 text-center">Benefits of Investing in Fixed Deposit</h2>
            <ul className="list-disc ml-6 space-y-2 text-gray-700">
              {benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link
              to="/contact"
              className="bg-blue-700 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-800 transition"
            >
              Invest in Fixed Deposit
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}