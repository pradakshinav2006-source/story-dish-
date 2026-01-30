import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";

import heroImage from "../assets/payment.jpg";
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function Payment() {
  const [selected, setSelected] = useState(null);
  const [showThanks, setShowThanks] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const supportOptions = [
    {
      id: 1,
      title: "Grandmother’s Tea",
      desc: "A warm memory brewed with love",
      amount: "₹49",
      emoji: "🍵",
    },
    {
      id: 2,
      title: "Sunday Family Lunch",
      desc: "Stories shared around the table",
      amount: "₹99",
      emoji: "🍲",
    },
    {
      id: 3,
      title: "Festival Sweet Memory",
      desc: "Moments wrapped in sweetness",
      amount: "₹199",
      emoji: "🍰",
    },
  ];

  const handleSupport = async (item) => {
  try {
    const res = await fetch(`${API_URL}/api/payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Demo User",
        amount: item.amount.replace("₹", ""),
      }),
    });

    const data = await res.json();
    setSelected(item);
    setShowThanks(true);
  } catch (error) {
    console.error("Payment error:", error);
  }
};



  return (
    <div className="min-h-screen bg-[#fffbe8] text-gray-900">
      <Navbar />

      {/* HERO SECTION */}
      <div className="bg-gradient-to-b from-yellow-50 to-white min-h-[60vh] sm:min-h-[600px] overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 py-14">
          <div className="grid md:grid-cols-2 gap-10 items-center">

            {/* TEXT */}
            <div data-aos="fade-right">
              <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
                <span className="block text-yellow-600">Support</span>
                <span className="block">A Memory</span>
                <span className="block text-yellow-600">That Matters</span>
              </h1>

              <p className="text-gray-700 text-lg max-w-xl">
                Your support helps preserve real recipes, emotions, and
                untold stories from kitchens across generations.
              </p>
            </div>

            {/* IMAGE */}
            <div
              data-aos="zoom-in"
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src={heroImage}
                alt="Support StoryDish"
                className="w-full h-[260px] sm:h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SUPPORT OPTIONS */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2
          data-aos="fade-up"
          className="text-3xl font-semibold text-center mb-10"
        >
          Choose a Memory to Support 💛
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {supportOptions.map((item) => (
            <div
              key={item.id}
              data-aos="fade-up"
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition"
            >
              <div className="text-5xl mb-4">{item.emoji}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 mb-4">{item.desc}</p>

              <button
                onClick={() => handleSupport(item)}
                className="mt-4 w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-full transition"
              >
                Support {item.amount}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* FAKE PAYMENT SUCCESS */}
      {showThanks && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div
            data-aos="zoom-in"
            className="bg-white rounded-3xl p-10 max-w-md text-center shadow-2xl"
          >
            <h3 className="text-3xl mb-4">Thank You ❤️</h3>
            <p className="text-gray-700 mb-4">
              You supported <strong>{selected.title}</strong>.
            </p>

            <p className="italic text-gray-600 mb-6">
              “Some recipes deserve to be remembered forever.”
            </p>

            <button
              onClick={() => setShowThanks(false)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-full font-semibold"
            >
              Continue Exploring
            </button>
          </div>
        </div>
      )}

      {/* IMPACT COUNTER */}
      <div className="bg-yellow-50 py-14">
        <div className="max-w-5xl mx-auto px-6 grid sm:grid-cols-3 gap-8 text-center">
          <div data-aos="fade-up">
            <h3 className="text-4xl font-bold text-yellow-600">1,248</h3>
            <p>Stories Preserved</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="150">
            <h3 className="text-4xl font-bold text-yellow-600">612</h3>
            <p>Recipes Shared</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-4xl font-bold text-yellow-600">389</h3>
            <p>Supporters</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
