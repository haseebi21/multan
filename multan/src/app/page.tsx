"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          The World of Aeroplanes
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Aeroplanes have revolutionized the way we travel and connect with the
          world. From commercial jets to fighter planes, they define modern
          transportation and defense.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Explore More
        </button>
      </section>

      {/* Categories Section */}
      <section className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-6xl w-full">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">
            Commercial Jets
          </h3>
          <p className="mt-2 text-gray-600">
            Used by airlines to transport millions of passengers across the
            globe safely and quickly.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">
            Military Aircraft
          </h3>
          <p className="mt-2 text-gray-600">
            Fighter jets and bombers that play a key role in national defense
            and security.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">
            Private Planes
          </h3>
          <p className="mt-2 text-gray-600">
            Luxurious and small aircraft used by businesses and individuals for
            comfort and speed.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} Aeroplanes World. All rights reserved.
      </footer>
    </main>
  );
};

export default HomePage;