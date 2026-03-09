import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import {
  FaShieldAlt,
  FaUserInjured,
  FaHospital,
  FaAmbulance,
  FaMoneyBillWave,
  FaHeartbeat
} from "react-icons/fa";

export default function PersonalAccidentInsurance() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FaUserInjured />,
      title: "Accidental Death Cover",
      desc: "Provides financial protection to your family in case of accidental death."
    },
    {
      icon: <FaShieldAlt />,
      title: "Permanent Disability Protection",
      desc: "Covers permanent total or partial disability caused by accidents."
    },
    {
      icon: <FaHospital />,
      title: "Hospitalization Coverage",
      desc: "Covers medical treatment and hospitalization expenses after accidents."
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Daily Cash Allowance",
      desc: "Provides daily cash benefit during hospitalization to manage expenses."
    }
  ];

  const coverage = [
    {
      icon: <FaAmbulance />,
      title: "Emergency Transportation",
      desc: "Covers ambulance and emergency transport costs during accidents."
    },
    {
      icon: <FaHeartbeat />,
      title: "Accidental Injury Treatment",
      desc: "Financial support for treatment and rehabilitation after injuries."
    },
    {
      icon: <FaUserInjured />,
      title: "Partial Disability Cover",
      desc: "Compensation for partial disability caused by accidents."
    },
    {
      icon: <FaShieldAlt />,
      title: "Comprehensive Protection",
      desc: "Protection against multiple accident-related risks under one policy."
    }
  ];

  const benefits = [
    "Financial protection against unexpected accidents",
    "Affordable premiums with high coverage benefits",
    "Compensation for accidental death or disability",
    "Coverage for hospitalization and emergency treatment",
    "Peace of mind knowing you and your family are protected"
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: "Personal Accident Insurance Advisory",
    description:
      "Professional advisory services for personal accident insurance plans providing financial protection against accidental injuries, disability and death.",
    areaServed: "India",
    serviceType: "Personal Accident Insurance",
    provider: {
      "@type": "Organization",
      name: "Kakkad Financial Services"
    }
  };

  return (
    <>
      <Helmet>
        <title>Personal Accident Insurance | Accident Protection Plans</title>

        <meta
          name="description"
          content="Get personal accident insurance plans that provide financial protection against accidental injuries, disability and death. Secure your future today."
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
              Personal Accident Insurance
            </h1>

            <p className="text-lg max-w-3xl mx-auto">
              Personal accident insurance provides financial protection against
              unexpected accidents that may result in injury, disability, or
              loss of life. With rising medical expenses and unforeseen risks,
              having the right accident insurance coverage ensures financial
              stability and security for you and your family.
            </p>
          </div>

          {/* Key Features */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-10">
              Key Features of Personal Accident Insurance
            </h2>

            <div className="grid sm:grid-cols-2 gap-8">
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

          {/* Coverage */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-10">
              Coverage Offered
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {coverage.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
                >
                  <div className="text-3xl text-blue-600 mb-3">
                    {item.icon}
                  </div>

                  <h3 className="text-xl font-semibold mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-8">
              Benefits of Personal Accident Insurance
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

            <p className="max-w-3xl mx-auto text-lg">
              Our insurance advisory services focus on helping individuals and
              families choose the right personal accident insurance plans that
              provide maximum protection. We compare multiple policies, explain
              coverage details clearly, and guide you toward the best insurance
              solutions based on your financial goals and risk profile.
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