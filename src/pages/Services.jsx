
import React from 'react'



export default function Services() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-gray-800 mb-10">Our Services</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-white shadow-lg rounded-xl border border-gray-100 hover:shadow-xl duration-300">
          <h2 className="text-xl font-semibold mb-3">Web Development</h2>
          <p className="text-gray-600">
            Build modern websites using React, Tailwind, and more.
          </p>
        </div>

        <div className="p-6 bg-white shadow-lg rounded-xl border border-gray-100 hover:shadow-xl duration-300">
          <h2 className="text-xl font-semibold mb-3">UI/UX Design</h2>
          <p className="text-gray-600">
            Create beautiful interfaces and user-friendly layouts.
          </p>
        </div>

        <div className="p-6 bg-white shadow-lg rounded-xl border border-gray-100 hover:shadow-xl duration-300">
          <h2 className="text-xl font-semibold mb-3">SEO Optimization</h2>
          <p className="text-gray-600">
            Improve visibility and get more organic traffic.
          </p>
        </div>
      </div>
    </section>
  );
}
