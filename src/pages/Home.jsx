import React from 'react'

export default function Home() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Welcome to Our Website
      </h1>
      <p className="mt-4 text-gray-600 text-lg max-w-xl">
        A clean and modern multi-page website built with React and Tailwind CSS.
      </p>

      <button className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium shadow-lg">
        Get Started
      </button>
    </section>
  );
}
