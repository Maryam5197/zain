"use client";
import React from "react";

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="text-center py-20 px-6 bg-white shadow-md">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4 tracking-tight">
          About <span className="text-blue-600">BrandName</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          We are passionate about creating premium, sustainable products that
          blend style, comfort, and functionality for modern living.
        </p>
      </section>

      {/* Mission & Vision Section */}
      <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-10">
        <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-1 transition transform">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3 border-l-4 border-blue-500 pl-3">
            Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to craft timeless essentials using sustainable
            materials that inspire confidence and elevate your everyday
            experiences. We value quality over quantity and design over
            distraction.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-1 transition transform">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3 border-l-4 border-blue-500 pl-3">
            Our Vision
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We envision a world where simplicity meets sophistication, and where
            customers can express their individuality through products designed
            with purpose and creativity.
          </p>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          Why Choose <span className="text-blue-600">Us?</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Premium Quality",
              desc: "We ensure top-notch materials and craftsmanship in every product.",
            },
            {
              title: "Sustainable Design",
              desc: "Eco-friendly practices and ethical sourcing guide all we do.",
            },
            {
              title: "Modern Aesthetic",
              desc: "Minimal, stylish, and made for everyday comfort and beauty.",
            },
            {
              title: "Customer Focused",
              desc: "Your satisfaction is at the heart of every decision we make.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition duration-300 hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Message */}
      <footer className="text-center py-10 text-gray-500 text-sm">
        © {new Date().getFullYear()} BrandName — Designed with care and passion.
      </footer>
    </div>
  );
};

export default AboutPage;
