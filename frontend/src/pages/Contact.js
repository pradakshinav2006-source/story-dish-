// src/pages/Contact.js
import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";

// New Hero image
import contactHero from "../assets/contact-hero-2.jpg"; // Replace with your new image path
const API_URL = process.env.REACT_APP_API_URL;


export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 

  // Handle form submit
  const handleSubmit = async (e) => {
  e.preventDefault();
  setSuccessMsg("");

  try {
    const res = await fetch(`${API_URL}/api/contact`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(formData),
});


    if (!res.ok) {
      throw new Error("Server error");
    }

    const data = await res.json();
    setSuccessMsg("✅ Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });

  } catch (err) {
    console.error(err);
    setSuccessMsg("❌ Failed to send message. Please try again.");
  }
};


  return (
    <div className="min-h-screen bg-white dark:bg-black dark:text-white text-black">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section (like Collections page) */}
      <div className="bg-gradient-to-b from-yellow-50 to-white h-[600px] overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            {/* Text Side */}
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
                <span data-aos="fade-up" className="block text-yellow-600">
                  Contact
                </span>
                <span data-aos="fade-up" data-aos-delay="150" className="block text-gray-900">
                  Get in Touch
                </span>
                <span data-aos="fade-up" data-aos-delay="300" className="block text-yellow-600">
                  With StoryDish
                </span>
              </h1>
              <p data-aos="fade-up" data-aos-delay="450" className="text-gray-700 text-lg max-w-xl">
                Have questions, suggestions, or just want to say hello? Reach out to us using the form or contact details below.
              </p>
            </div>

            {/* Image Side */}
            <div data-aos="zoom-in" className="relative rounded-3xl overflow-hidden shadow-2xl animate-[float_6s_ease-in-out_infinite]">
              <img src={contactHero} alt="Contact Hero" className="w-full h-[420px] object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <section className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-4 gap-10">
        <div data-aos="fade-up" className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
          <h3 className="font-semibold text-yellow-500 mb-2">Location</h3>
          <p className="text-gray-700 dark:text-gray-300">123 StoryDish Street, Food City</p>
        </div>
        <div data-aos="fade-up" data-aos-delay="100" className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
          <h3 className="font-semibold text-yellow-500 mb-2">Call Us</h3>
          <p className="text-gray-700 dark:text-gray-300">+91 123 456 7890</p>
        </div>
        <div data-aos="fade-up" data-aos-delay="200" className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
          <h3 className="font-semibold text-yellow-500 mb-2">Email</h3>
          <p className="text-gray-700 dark:text-gray-300">hello@storydish.com</p>
        </div>
        <div data-aos="fade-up" data-aos-delay="300" className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
          <h3 className="font-semibold text-yellow-500 mb-2">Opening Hours</h3>
          <p className="text-gray-700 dark:text-gray-300">Mon - Sat: 9AM - 6PM</p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="max-w-6xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Image Side */}
        <div data-aos="fade-right">
          <img src={contactHero} alt="Contact Us" className="rounded-3xl shadow-2xl w-full object-cover" />
        </div>

        {/* Form Side */}
        <form onSubmit={handleSubmit} data-aos="fade-left" className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-xl space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Reach & Get in Touch</h2>
          {successMsg && (
  <p className="text-center font-medium text-green-600">
    {successMsg}
  </p>
)}

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 h-40"
            required
          ></textarea>
          <button type="submit" className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold transition-all">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
