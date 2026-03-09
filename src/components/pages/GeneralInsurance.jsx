import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import {
  FaCar,
  FaHome,
  FaPlane,
  FaBuilding,
  FaShieldAlt,
  FaMoneyBillWave
} from "react-icons/fa";

export default function GeneralInsurance() {
  const navigate = useNavigate();

  const policies = [
    {
      icon: <FaCar />,
      title: "Vehicle Insurance",
      desc: "Protect your car or bike against accidents, theft, and natural disasters with comprehensive motor insurance coverage."
    },
    {
      icon: <FaHome />,
      title: "Home Insurance",
      desc: "Secure your home, property, and valuable belongings against risks like fire, theft, and natural calamities."
    },
    {
      icon: <FaPlane />,
      title: "Travel Insurance",
      desc: "Stay protected during domestic and international travel with coverage for medical emergencies, trip cancellations, and lost luggage."
    },
    {
      icon: <FaBuilding />,
      title: "Business Insurance",
      desc: "Safeguard your business assets, office property, and operations against unexpected risks and liabilities."
    }
  ];

  const benefits = [
    "Protection against financial losses caused by accidents or disasters",
    "Coverage for valuable assets including vehicles, homes and businesses",
    "Affordable premiums with flexible policy options",
    "Peace of mind knowing your assets are protected",
    "Access to reliable claim support and assistance"
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: "General Insurance Advisory Services",
    description:
      "Professional advisory services for general insurance plans including vehicle, home, travel and business insurance.",
    areaServed: "India",
    serviceType: "General Insurance",
    provider: {
      "@type": "Organization",
      name: "Kakkad Financial Services"
    }
  };

  return (
    <>
      <Helmet>
        <title>General Insurance Plans | Vehicle, Home & Travel Insurance</title>

        <meta
          name="description"
          content="Explore general insurance plans including motor insurance, home insurance, travel insurance and business insurance. Protect your assets with expert guidance."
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
              General Insurance Services
            </h1>

            <p className="text-lg max-w-3xl mx-auto">
              General insurance helps protect your valuable assets from
              unexpected risks such as accidents, natural disasters, theft,
              and travel emergencies. Our advisory services help individuals
              and businesses choose the most suitable insurance policies for
              complete financial protection.
            </p>
          </div>

          {/* Insurance Types */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-10">
              Types of General Insurance
            </h2>

            <div className="grid sm:grid-cols-2 gap-8">
              {policies.map((policy, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
                >
                  <div className="text-4xl text-blue-600 mb-4 animate-pulse">
                    {policy.icon}
                  </div>

                  <h3 className="text-xl font-semibold mb-2">
                    {policy.title}
                  </h3>

                  <p className="text-gray-600">
                    {policy.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-8">
              Benefits of General Insurance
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
              Our experienced advisors help you compare multiple insurance
              policies and choose the right coverage for your needs. Whether
              it is protecting your vehicle, home, travel plans or business
              assets, we ensure you receive the best insurance solutions with
              maximum protection and value.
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