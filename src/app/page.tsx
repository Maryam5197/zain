"use client";
import React from "react";
import Link from "next/link";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between max-w-6xl mx-auto px-6 py-20">
        {/* Text Content */}
        <div className="md:w-1/2 mt-10 md:mt-0">
          <h1 className="text-5xl font-extrabold text-gray-800 leading-tight mb-4">
            Welcome to <span className="text-blue-600">ShopEase</span>
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            Discover premium products crafted for your comfort and style. Shop
            the latest trends and timeless essentials — all in one place.
          </p>
          <Link
            href="/products"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
          >
            Shop Now
          </Link>
        </div>

        {/* Hero Image */}
        <div className="md:w-1/2 flex justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero.jpg/"
            alt="Hero Banner"
            className="rounded-2xl shadow-lg w-full max-w-md object-cover hover:scale-105 transition duration-500"
          />
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Featured <span className="text-blue-600">Products</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Classic T-Shirt",
              price: "$29",
              image: "/tshirt.jpg",
            },
            {
              title: "Denim Jacket",
              price: "$99",
              image: "/jacket.jpg",
            },
            {
              title: "Sport Sneakers",
              price: "$89",
              image: "/sneakers.jpg",
            },
          ].map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-60 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {product.title}
                </h3>
                <p className="text-gray-600 mb-4">{product.price}</p>
                <Link
                  href="/products"
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                >
                  View Product
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-blue-600 py-16 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Join Our Style Circle</h2>
        <p className="max-w-2xl mx-auto text-lg mb-6">
          Get early access to new arrivals, exclusive discounts, and insider
          fashion updates.
        </p>
        <Link
          href="/contact"
          className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100 transition"
        >
          Contact Us
        </Link>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 text-sm">
        © {new Date().getFullYear()} ShopEase — Crafted with passion.
      </footer>
    </div>
  );
};

export default HomePage;
