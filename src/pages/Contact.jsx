import React from 'react'




export default function Contact() {
  return (
    <section className="max-w-xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Contact Us</h1>

      <form className="space-y-6">
        <input
          placeholder="Your Name"
          className="w-full border px-4 py-3 rounded-xl shadow-sm"
        />

        <input
          placeholder="Your Email"
          className="w-full border px-4 py-3 rounded-xl shadow-sm"
        />

        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full border px-4 py-3 rounded-xl shadow-sm"
        ></textarea>

        <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold shadow-md">
          Send Message
        </button>
      </form>
    </section>
  );
}
