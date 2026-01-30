import { useEffect } from "react";
import Navbar from "../components/Navbar";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "../components/Footer";

// Hero image ONLY
import experienceHero from "../assets/experience-hero.jpg";

export default function Experience() {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white">
      <Navbar />

      {/* =========================
          HERO SECTION (Collections page style)
         ========================= */}
      <div className="bg-gradient-to-b from-yellow-50 to-white h-[600px] overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            {/* Hero Text */}
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
                <span data-aos="fade-up" className="block text-yellow-600">
                  Experience
                </span>
                <span data-aos="fade-up" data-aos-delay="150" className="block text-gray-900 dark:text-white">
                  The StoryDish Way
                </span>
                <span data-aos="fade-up" data-aos-delay="300" className="block text-yellow-600">
                  Slow. Intentional. Human.
                </span>
              </h1>
              <p data-aos="fade-up" data-aos-delay="450" className="text-gray-700 dark:text-gray-300 text-lg max-w-xl">
                Dive into a journey where cooking is about savoring the moment, feeling the process, and connecting with the flavors, memories, and stories behind every dish.
              </p>
            </div>

            {/* Hero Image */}
            <div
              data-aos="zoom-in"
              className="relative rounded-3xl overflow-hidden shadow-2xl animate-[float_6s_ease-in-out_infinite]"
            >
              <img
                src={experienceHero}
                alt="StoryDish Experience"
                className="w-full h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          EXPERIENCE FLOW (STEP CARDS)
         ========================= */}
      <section className="relative max-w-6xl mx-auto px-8 py-36">
        <div className="absolute left-1/2 top-0 bottom-0 border-l-2 border-dotted border-yellow-300/60 hidden md:block"></div>

        {/* Step 1 */}
        <div className="flex justify-start mb-28">
          <div
            data-aos="fade-right"
            className="group flex items-center gap-6 bg-teal-100 rounded-full px-10 py-7 w-[520px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow text-xl transition-transform duration-500 group-hover:scale-110">
              💡
            </div>
            <div>
              <p className="text-xs tracking-widest text-yellow-600 font-medium mb-1">STEP 01</p>
              <h3 className="text-lg font-semibold mb-1">Arrive With a Mood</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Choose how you feel, not what to cook.</p>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex justify-end mb-28">
          <div
            data-aos="fade-left"
            className="group flex items-center gap-6 bg-cyan-100 rounded-full px-10 py-7 w-[520px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow text-xl transition-transform duration-500 group-hover:scale-110">📖</div>
            <div>
              <p className="text-xs tracking-widest text-yellow-600 font-medium mb-1">STEP 02</p>
              <h3 className="text-lg font-semibold mb-1">Discover a Story</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Every recipe begins with a memory.</p>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex justify-start mb-28">
          <div
            data-aos="fade-right"
            className="group flex items-center gap-6 bg-blue-100 rounded-full px-10 py-7 w-[520px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow text-xl transition-transform duration-500 group-hover:scale-110">🍳</div>
            <div>
              <p className="text-xs tracking-widest text-yellow-600 font-medium mb-1">STEP 03</p>
              <h3 className="text-lg font-semibold mb-1">Cook Slowly</h3>
              <p className="text-sm text-gray-600 leading-relaxed">No rush. One calm step at a time.</p>
            </div>
          </div>
        </div>

        {/* Step 4 */}
        <div className="flex justify-end">
          <div
            data-aos="fade-left"
            className="group flex items-center gap-6 bg-indigo-100 rounded-full px-10 py-7 w-[520px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow text-xl transition-transform duration-500 group-hover:scale-110">✍️</div>
            <div>
              <p className="text-xs tracking-widest text-yellow-600 font-medium mb-1">STEP 04</p>
              <h3 className="text-lg font-semibold mb-1">Reflect & Journal</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Save what you felt. Remember the moment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          UNIQUE ENDING SECTION
         ========================= */}
      <section className="bg-yellow-50 dark:bg-gray-900 py-32 px-8 text-center relative overflow-hidden">
        <h2 data-aos="fade-up" className="text-4xl sm:text-5xl font-bold mb-6">
          The Essence of Slow Cooking
        </h2>
        <p data-aos="fade-up" data-aos-delay="150" className="text-gray-700 dark:text-gray-300 max-w-3xl mx-auto mb-10 text-lg leading-relaxed">
          Cooking is not a race. It’s a mindful experience where aromas, textures, and flavors tell stories. Here, you’re invited to slow down, savor each moment, and celebrate the little joys that make every dish unforgettable.
        </p>

        {/* Decorative floating elements */}
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-yellow-200 rounded-full opacity-50 animate-pulse"></div>
        <div className="absolute -top-16 -right-16 w-72 h-72 bg-yellow-300 rounded-full opacity-40 animate-pulse"></div>
      </section>
      {/* Footer */}
  <Footer />
    </div>
  );
}
