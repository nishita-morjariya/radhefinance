import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import {
  FaHospital,
  FaHeartbeat,
  FaUserShield,
  FaUsers,
  FaStethoscope,
  FaHandHoldingMedical
} from "react-icons/fa";

export default function HealthInsurance() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FaHospital />,
      title: "Cashless Hospitalization",
      desc: "Access treatment at a large network of hospitals with cashless claim facilities."
    },
    {
      icon: <FaHeartbeat />,
      title: "Critical Illness Coverage",
      desc: "Additional protection for serious illnesses like cancer, heart disease, and kidney failure."
    },
    {
      icon: <FaUserShield />,
      title: "Complete Medical Protection",
      desc: "Covers hospitalization, pre and post medical expenses, and treatment costs."
    },
    {
      icon: <FaUsers />,
      title: "Family Floater Plans",
      desc: "Single policy covering your entire family with affordable premiums."
    }
  ];

  const plans = [
    {
      icon: <FaUserShield />,
      title: "Individual Health Insurance",
      desc: "Provides coverage for one individual against hospitalization and medical expenses."
    },
    {
      icon: <FaUsers />,
      title: "Family Floater Insurance",
      desc: "Covers multiple family members under one policy with a shared sum insured."
    },
    {
      icon: <FaStethoscope />,
      title: "Critical Illness Insurance",
      desc: "Provides financial support if diagnosed with major life-threatening diseases."
    },
    {
      icon: <FaHandHoldingMedical />,
      title: "Senior Citizen Health Plans",
      desc: "Specialized health insurance policies designed for people above 60 years."
    }
  ];

  const benefits = [
    "Financial protection against rising medical costs",
    "Coverage for hospitalization and surgeries",
    "Tax benefits under Section 80D of Income Tax Act",
    "Peace of mind during medical emergencies",
    "Access to quality healthcare services"
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: "Health Insurance Advisory Services",
    description:
      "Professional health insurance advisory services helping individuals and families choose the best medical insurance plans.",
    areaServed: "India",
    serviceType: "Health Insurance Planning",
    provider: {
      "@type": "Organization",
      name: "Kakkad Financial Services"
    }
  };

  return (
    <>
      <Helmet>
        <title>Health Insurance Advisor | Medical Insurance Plans</title>

        <meta
          name="description"
          content="Get expert advice on health insurance plans including family floater, critical illness cover and senior citizen plans. Protect your health and finances today."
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
              Health Insurance Plans
            </h1>

            <p className="text-lg max-w-3xl mx-auto">
              Health insurance helps protect you and your family from the
              rising cost of medical treatments. Our health insurance advisory
              services help you choose the right policies that provide
              financial security and access to quality healthcare facilities.
            </p>
          </div>

          {/* Key Features */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-10">
              Key Features of Health Insurance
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

          {/* Types of Health Insurance */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-10">
              Types of Health Insurance Plans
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
              Benefits of Health Insurance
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
              Why Choose Our Health Insurance Advisory?
            </h2>

            <p className="max-w-3xl mx-auto text-lg">
              We provide expert guidance to help individuals and families
              select the most suitable health insurance plans. Our advisory
              approach focuses on understanding your healthcare needs,
              comparing multiple insurance options, and helping you choose
              policies that offer maximum protection and value.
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