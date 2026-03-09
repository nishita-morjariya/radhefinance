import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import {
  FaShieldAlt,
  FaPiggyBank,
  FaHeartbeat,
  FaChartLine,
  FaUserShield,
  FaHandHoldingUsd,
} from "react-icons/fa";

export default function LifeInsurance() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FaShieldAlt />,
      title: "Family Financial Security",
      desc: "Ensure your loved ones remain financially secure even in your absence."
    },
    {
      icon: <FaPiggyBank />,
      title: "Long-Term Wealth Creation",
      desc: "Combine life protection with disciplined savings and investment growth."
    },
    {
      icon: <FaHeartbeat />,
      title: "Critical Illness Protection",
      desc: "Additional financial support during serious health conditions."
    },
    {
      icon: <FaChartLine />,
      title: "Investment Opportunities",
      desc: "Market-linked plans offering potential long-term returns."
    }
  ];

  const plans = [
    {
      icon: <FaUserShield />,
      title: "Term Insurance",
      desc: "Affordable protection plans offering high life coverage for a fixed period."
    },
    {
      icon: <FaPiggyBank />,
      title: "Endowment Plans",
      desc: "A combination of insurance protection and savings for future goals."
    },
    {
      icon: <FaChartLine />,
      title: "ULIPs",
      desc: "Insurance combined with investment in equity or debt funds for wealth creation."
    },
    {
      icon: <FaHandHoldingUsd />,
      title: "Whole Life Insurance",
      desc: "Provides lifelong coverage and builds financial value over time."
    }
  ];

  const benefits = [
    "Financial protection for family members",
    "Long-term wealth creation and savings",
    "Tax benefits under Section 80C and 10(10D)",
    "Peace of mind knowing your family is protected",
    "Helps achieve financial goals like education or retirement"
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: "Life Insurance Advisory Services",
    description:
      "Professional life insurance advisory services offering term plans, ULIPs, and wealth protection solutions.",
    areaServed: "India",
    serviceType: "Life Insurance Planning",
    provider: {
      "@type": "Organization",
      name: "Kakkad Financial Services"
    }
  };

  return (
    <>
      <Helmet>
        <title>Life Insurance Advisor | Secure Your Family's Future</title>

        <meta
          name="description"
          content="Get expert life insurance advisory services including term insurance, ULIPs, and savings plans. Protect your family's financial future today."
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
            <h1 className="text-4xl font-bold mb-4">
              Life Insurance Solutions
            </h1>

            <p className="text-lg max-w-3xl mx-auto text-blue-900">
              Life insurance is one of the most essential financial tools to
              protect your family’s future. Our life insurance advisory
              services help individuals choose the right plans that provide
              financial protection, tax benefits, and long-term wealth
              creation.
            </p>
          </div>

          {/* Features */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-10">
              Key Features
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
                >
                  <div className="text-4xl text-blue-600 mb-4 animate-pulse">
                    {feature.icon}
                  </div>

                  <h3 className="text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Types of Plans */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-10">
              Types of Life Insurance Plans
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
                >
                  <div className="text-3xl text-blue-600 mb-3">
                    {plan.icon}
                  </div>

                  <h3 className="text-xl font-semibold mb-2">
                    {plan.title}
                  </h3>

                  <p className="text-gray-600">
                    {plan.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-8">
              Benefits of Life Insurance
            </h2>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <ul className="space-y-4 text-gray-700">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    ✔ {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-16 text-center">
            <h2 className="text-2xl font-semibold mb-6">
              Why Choose Our Insurance Advisory?
            </h2>

            <p className="max-w-3xl mx-auto text-lg text-blue-900">
              With years of experience in financial planning and insurance
              advisory services, we help individuals and families choose the
              right life insurance policies based on their financial goals,
              risk tolerance, and long-term plans. Our mission is to provide
              transparent advice and reliable protection for your future.
            </p>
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