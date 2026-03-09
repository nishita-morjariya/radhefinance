import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FaChartLine, FaClock, FaBalanceScale, FaRocket } from "react-icons/fa";

export default function Stocks() {
  const navigate = useNavigate();

  const stockTypes = [
    {
      icon: <FaChartLine />,
      title: "Equity Delivery",
      desc: "Buy shares of companies to hold long-term, benefiting from capital appreciation and dividends while building wealth steadily."
    },
    {
      icon: <FaClock />,
      title: "Intraday Trading",
      desc: "Trade stocks within the same day to earn quick returns, leveraging market volatility with expert strategies and risk management."
    },
    {
      icon: <FaBalanceScale />,
      title: "Futures & Options (F&O)",
      desc: "Trade derivatives for high-leverage opportunities, hedging risks or speculating on market movements with advanced trading tools."
    },
    {
      icon: <FaRocket />,
      title: "IPO Investment",
      desc: "Apply for Initial Public Offerings and invest early in high-growth companies to potentially maximize long-term returns."
    }
  ];

  const benefits = [
    "Diversify your investment portfolio across multiple stocks and sectors",
    "Potential for high returns with long-term equity investments",
    "Access to professional guidance for smarter trading decisions",
    "Flexible strategies including delivery, intraday, F&O, and IPOs",
    "Structured risk management for safer market participation"
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: "Stocks Investment",
    description: "Invest in stock market options including Equity Delivery, Intraday Trading, F&O, and IPOs to grow wealth with professional guidance.",
    provider: {
      "@type": "Organization",
      name: "Kakkad Financial Services"
    },
    productType: "Stock Market Investment",
    audience: {
      "@type": "Audience",
      audienceType: "Individual Investors"
    }
  };

  return (
    <>
      <Helmet>
        <title>Stocks Investment | Equity, Intraday, F&O & IPO</title>
        <meta
          name="description"
          content="Invest in stocks with options for Equity Delivery, Intraday Trading, Futures & Options, and IPOs. Grow wealth with expert guidance and risk management."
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
            <h1 className="text-4xl font-bold mb-4">Stocks Investment</h1>
            <p className="text-lg max-w-3xl mx-auto">
              Explore stock market investment options to grow your wealth with professional guidance and structured strategies.
            </p>
          </div>

          {/* Stock Types */}
          <div className="grid sm:grid-cols-2 gap-8 mb-16">
            {stockTypes.map((stock, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-2"
              >
                <div className="text-4xl text-blue-600 mb-4 animate-pulse">
                  {stock.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{stock.title}</h3>
                <p className="text-gray-700">{stock.desc}</p>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="bg-white p-6 rounded-xl shadow-md mb-16">
            <h2 className="text-2xl font-semibold mb-4 text-center">Benefits of Investing in Stocks</h2>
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
              Start Investing in Stocks
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}