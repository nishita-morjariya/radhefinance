import React from "react";
import { FaLinkedin, FaEnvelope } from "react-icons/fa";
import bhadresh from '../assets/images/bhadresh.jpg';
import meet from '../assets/images/meet.jpg';
export default function AboutUs() {
  const team = [
    {
      name: "Bhadresh N. Kakkad",
      role: "Senior Financial Advisor",
      experience: "15+ Years Experience",
      img: bhadresh,
      desc: "Expert in investment planning, insurance solutions and long-term financial strategies. Dedicated to helping families achieve financial security and stability."
    },
    {
      name: "Meet B. Kakkad",
      role: "Financial Consultant",
      experience: "5+ Years Experience",
      img: meet,
      desc: "Focused on modern investment strategies, wealth management and financial planning for individuals and growing businesses."
    }
  ];

  return (
    <section
      id="aboutus"
      className="bg-gray-50 text-gray-800 py-16 px-6 sm:px-10 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900">
            Meet Our Financial Experts
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Our experienced advisors help individuals and families build
            strong financial futures through smart investments and
            personalized financial planning.
          </p>
        </div>

        {/* Team Cards */}
        <div className="grid md:grid-cols-2 gap-10">

          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
            >
              {/* Image */}
              <div className="flex justify-center pt-6">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-48 h-48 object-cover rounded-xl shadow-md hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-blue-900">
                  {member.name}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {member.role}
                </p>

                {/* Experience Badge */}
                <div className="mt-3 inline-block bg-blue-100 text-blue-900 px-3 py-1 rounded-full text-xs font-medium">
                  {member.experience}
                </div>

                <p className="text-gray-700 mt-4 text-sm leading-relaxed">
                  {member.desc}
                </p>

                {/* Social Icons */}
                <div className="flex justify-center gap-4 mt-5 text-blue-900 text-lg">
                  <a href="#" className="hover:text-blue-600">
                    <FaLinkedin />
                  </a>
                  <a href="mailto:info@example.com" className="hover:text-blue-600">
                    <FaEnvelope />
                  </a>
                </div>
              </div>
            </div>
          ))}

        </div>

        {/* Contact Button */}
        <div className="text-center mt-14">
          <a
            href="#contact"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-blue-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-800 transition"
          >
            Talk to Our Experts
          </a>
        </div>

      </div>
    </section>
  );
}