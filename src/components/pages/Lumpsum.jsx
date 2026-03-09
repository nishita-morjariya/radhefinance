import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FaChartLine, FaCoins, FaBalanceScale, FaPiggyBank } from "react-icons/fa";

export default function Lumpsum() {
  const navigate = useNavigate();

  const benefits = [
    "One-time investment with long-term growth potential",
    "Ideal during market corrections or bullish phases",
    "Higher return potential compared to staggered investing",
    "Best suited for investors with surplus capital",
    "Simple and easy to monitor investment"
  ];

  const fundTypes = [
    {
      icon: <FaChartLine />,
      title: "Equity Fund",
      link : "/equity",
      desc: "Invests in stocks of companies, suitable for long-term growth with higher risk tolerance."
    },
    {
      icon: <FaCoins />,
      title: "Equity Fund (Tax Saver – ELSS)",
      link : "/elss",
      desc: "Offers tax benefits under Section 80C with a 3-year lock-in period while aiming for capital appreciation."
    },
    {
      icon: <FaBalanceScale />,
      title: "Hybrid Fund",
      link : "/hybrid",
      desc: "Balances equity and debt investments to provide moderate risk and steady returns."
    },
    {
      icon: <FaPiggyBank />,
      title: "Debt Fund",
      link : "/debt",
      desc: "Invests in fixed-income instruments like bonds and government securities, ideal for conservative investors."
    }
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: "Lumpsum Investment Plan",
    description: "Invest a one-time amount in mutual funds for long-term wealth creation. Suitable for equity, hybrid, and debt fund options.",
    provider: {
      "@type": "Organization",
      name: "Kakkad Financial Services"
    },
    productType: "Mutual Fund Lumpsum Investment",
    audience: {
      "@type": "Audience",
      audienceType: "Individual Investors"
    }
  };

  return (
    <>
      <Helmet>
        <title>Lumpsum Investment Plans | Mutual Fund Investment</title>
        <meta
          name="description"
          content="Invest in Lumpsum mutual funds to create long-term wealth. Choose from Equity, ELSS, Hybrid, and Debt funds for your financial goals."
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
            <h1 className="text-4xl font-bold mb-4">Lumpsum Investment</h1>
            <p className="text-lg max-w-3xl mx-auto">
              Lumpsum investment allows you to invest a substantial amount at one time,
              ideal for investors with surplus funds aiming to benefit from market
              opportunities and achieve long-term financial goals.
            </p>
          </div>

          {/* Benefits */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-10">Benefits of Lumpsum Investment</h2>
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
            <h2 className="text-2xl font-semibold text-center mb-10">Mutual Fund Categories in Lumpsum</h2>
            <div className="grid sm:grid-cols-2 gap-8">
  {fundTypes.map((fund, index) => (
    <Link key={index} to={fund.link}>
      <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-2 cursor-pointer">

        <div className="text-4xl text-blue-600 mb-4 animate-pulse">
          {fund.icon}
        </div>

        <h3 className="text-xl font-semibold mb-2">
          {fund.title}
        </h3>

        <p className="text-gray-600">
          {fund.desc}
        </p>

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