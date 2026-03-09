import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FaUserTie, FaUsers, FaChalkboardTeacher } from "react-icons/fa";

export default function HrServices() {
  const services = [
    {
      icon: <FaUserTie />,
      title: "Recruitment & Staffing",
      desc: "Attract, evaluate, and hire top talent efficiently to build a strong workforce aligned with your business goals.",
    },
    {
      icon: <FaUsers />,
      title: "Employee Training & Development",
      desc: "Enhance employee skills with customized training programs and continuous learning initiatives.",
    },
    {
      icon: <FaChalkboardTeacher />,
      title: "HR Consulting & Compliance",
      desc: "Ensure smooth HR operations and compliance with labor laws while implementing best HR practices.",
    },
    {
      icon: <FaUserTie />,
      title: "Payroll & Benefits Management",
      desc: "Simplify payroll processing, manage employee benefits, and ensure timely salary disbursements.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>HR Services | Recruitment, Training & Payroll Management</title>
        <meta
          name="description"
          content="Professional HR services including recruitment, employee training, payroll management, and compliance consulting to grow your business."
        />
      </Helmet>

      <section id="hrservices" className="bg-gray-100 text-gray-800 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center bg-gray-200 p-10 rounded-xl shadow-lg">

          <h1 className="text-4xl font-bold mb-4">Our HR Services</h1>
          <p className="text-lg mb-12 max-w-3xl mx-auto">
            We provide comprehensive HR solutions to help your business manage talent, improve employee performance, and ensure compliance.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-2"
              >
                <div className="text-4xl text-blue-600 mb-4 animate-pulse">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-700">{service.desc}</p>
              </div>
            ))}
          </div>

          <Link
            to="/contact"
            className="bg-blue-700 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-800 transition"
          >
            Get HR Consultation
          </Link>

        </div>
      </section>
    </>
  );
}