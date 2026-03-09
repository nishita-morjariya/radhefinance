import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FaChartLine, FaCoins, FaBalanceScale, FaPiggyBank } from "react-icons/fa";

export default function SIP() {
  const navigate = useNavigate();

  const benefits = [
    "Start investing with small monthly amounts",
    "Disciplined approach to long-term wealth creation",
    "Reduces market timing risk through rupee cost averaging",
    "Flexible investment options and goal-based planning",
    "Compounds wealth effectively over time"
  ];

  const fundTypes = [
    {
      icon: <FaChartLine />,
      title: "Equity Fund",
      link : "/equity",
      desc: "Invests mainly in stocks of companies, offering high growth potential over the long term with higher risk."
    },
    {
      icon: <FaCoins />,
      title: "Equity Fund (Tax Saver – ELSS)",
      link : "/elss",
      desc: "Provides long-term capital growth with tax benefits under Section 80C of the Income Tax Act."
    },
    {
      icon: <FaBalanceScale />,
      title: "Hybrid Fund",
      link : "/hybrid",
      desc: "Combines equity and debt investments to balance risk and return, suitable for moderate investors."
    },
    {
      icon: <FaPiggyBank />,
      title: "Debt Fund",
      link : "/debt",
      desc: "Invests in bonds and fixed-income securities, ideal for conservative investors seeking stable returns."
    }
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: "Systematic Investment Plan (SIP)",
    description:
      "SIP allows investors to invest fixed amounts regularly into mutual funds, providing disciplined investing, wealth creation, and tax-saving benefits.",
    provider: {
      "@type": "Organization",
      name: "Kakkad Financial Services"
    },
    productType: "Mutual Fund Investment",
    audience: {
      "@type": "Audience",
      audienceType: "Individual Investors"
    }
  };

  return (
    <>
      <Helmet>
        <title>SIP Investment Plans | Systematic Investment Plan</title>
        <meta
          name="description"
          content="Invest in SIP (Systematic Investment Plan) to build wealth through disciplined investing in equity, debt, and hybrid mutual funds. Tax saving options available."
        />
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      </Helmet>

      <section className="min-h-screen bg-gradient-to-b from-blue-200 to-blue-400 text-blue-900 py-12 px-6">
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
            <h1 className="text-4xl font-bold mb-4">
              SIP (Systematic Investment Plan)
            </h1>

            <p className="text-lg max-w-3xl mx-auto">
              A Systematic Investment Plan (SIP) allows you to invest a fixed
              amount regularly into mutual funds. This disciplined approach
              helps you build wealth, reduce risk, and achieve your financial
              goals over time.
            </p>
          </div>

          {/* Benefits */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-10">
              Benefits of SIP
            </h2>

            <div className="grid sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
                >
                  <h3 className="text-lg font-semibold mb-2">✔ {benefit}</h3>
                </div>
              ))}
            </div>
          </div>

          {/* Fund Types */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-10">
              Mutual Fund Categories in SIP
            </h2>

            <div className="grid sm:grid-cols-2 gap-8">
  {fundTypes.map((fund, index) => (
    <Link key={index} to={fund.link || "#"}>
      <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-2 cursor-pointer">
        <div className="text-4xl text-blue-600 mb-4 animate-pulse">
          {fund.icon}
        </div>

        <h3 className="text-xl font-semibold mb-2">{fund.title}</h3>

        <p className="text-gray-600">{fund.desc}</p>
      </div>
    </Link>
  ))}
</div>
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