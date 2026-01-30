import { useEffect } from "react";
import Navbar from "../components/Navbar";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "../components/Footer";


// Replace with your actual image
import aboutImage from "../assets/about-illustration.png";
import mockImage from "../assets/storydish-mock.png";


export default function About() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
    });
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
      <Navbar />

      {/* =========================
          Hero Section (Collections Style)
         ========================= */}
      <div className="bg-gradient-to-b from-yellow-50 to-white dark:from-black dark:to-gray-900 h-[600px] overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid md:grid-cols-2 gap-14 items-center h-full">

            {/* Text Side */}
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
                <span
                  data-aos="fade-up"
                  className="block text-yellow-600"
                >
                  About
                </span>
                <span
                  data-aos="fade-up"
                  data-aos-delay="150"
                  className="block text-gray-900 dark:text-white"
                >
                  StoryDish
                </span>
                <span
                  data-aos="fade-up"
                  data-aos-delay="300"
                  className="block text-yellow-600"
                >
                  Slow. Human. Meaningful.
                </span>
              </h1>

              <p
                data-aos="fade-up"
                data-aos-delay="450"
                className="text-gray-700 dark:text-gray-300 text-lg max-w-xl"
              >
                StoryDish is an experiment in slowing down.
                We believe recipes are not instructions —
                they are memories written in flavors.
                Every dish carries a story, a mood, and a moment worth remembering.
              </p>
            </div>

            {/* Image Side */}
            <div
              data-aos="fade-left"
              data-aos-delay="500"
              className="relative"
            >
              <img
                src={aboutImage}
                alt="About StoryDish"
                className="rounded-2xl shadow-2xl w-full object-cover"
              />

              {/* Decorative floating shapes */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-yellow-200 rounded-full opacity-30 animate-pulse"></div>
              <div className="absolute bottom-10 -right-4 w-16 h-16 bg-pink-200 rounded-full opacity-20 animate-pulse"></div>
            </div>

          </div>
        </div>
      </div>

      
      {/* =========================
    StoryDish Showcase Section
   ========================= */}
<div className="relative bg-gradient-to-br from-yellow-50 via-white to-orange-50 dark:from-black dark:via-gray-900 dark:to-black py-28 overflow-hidden">

  <div className="max-w-7xl mx-auto px-8">
    
    {/* Heading */}
    <div className="text-center mb-20">
      <h2
        data-aos="fade-up"
        className="text-4xl sm:text-5xl font-bold mb-6"
      >
        Cooking Beyond
        <span className="text-yellow-600"> Recipes</span>
      </h2>

      <p
        data-aos="fade-up"
        data-aos-delay="150"
        className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto"
      >
        StoryDish helps you experience food as emotion, culture,
        and memory — not just instructions on a screen.
      </p>
    </div>

    {/* Content Grid */}
    <div className="grid lg:grid-cols-3 gap-14 items-center">

      {/* Left Features */}
      <div className="space-y-10">
        <div data-aos="fade-right">
          <h4 className="text-xl font-semibold mb-2">
            Mood-Based Cooking
          </h4>
          <p className="text-gray-600 dark:text-gray-400">
            Choose recipes based on how you feel — calm, nostalgic,
            joyful, or curious.
          </p>
        </div>

        <div data-aos="fade-right" data-aos-delay="150">
          <h4 className="text-xl font-semibold mb-2">
            Human Stories
          </h4>
          <p className="text-gray-600 dark:text-gray-400">
            Every recipe carries a personal memory from real kitchens
            and real people.
          </p>
        </div>
      </div>

      {/* Center Image / Mock */}
      <div
        data-aos="zoom-in"
        data-aos-delay="200"
        className="relative flex justify-center"
      >
        <img
  src={mockImage}
  alt="StoryDish App Preview"
  className="w-[280px] sm:w-[340px] rounded-3xl shadow-2xl"
/>


        {/* Floating badge */}
        <div className="absolute -top-6 -right-6 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow text-sm font-medium">
          🍲 Slow Food Experience
        </div>
      </div>

      {/* Right Features */}
      <div className="space-y-10">
        <div data-aos="fade-left">
          <h4 className="text-xl font-semibold mb-2">
            Curated Collections
          </h4>
          <p className="text-gray-600 dark:text-gray-400">
            Handpicked dishes grouped by stories, seasons,
            and shared experiences.
          </p>
        </div>

        <div data-aos="fade-left" data-aos-delay="150">
          <h4 className="text-xl font-semibold mb-2">
            Personal Journals
          </h4>
          <p className="text-gray-600 dark:text-gray-400">
            Save recipes, write reflections, and build your
            own food journey.
          </p>
        </div>
      </div>

    </div>

    {/* Stats */}
    <div className="grid sm:grid-cols-3 gap-10 mt-24 text-center">
      <div data-aos="fade-up">
        <h3 className="text-3xl font-bold text-yellow-600">100+</h3>
        <p className="text-gray-600 dark:text-gray-400">Story Recipes</p>
      </div>

      <div data-aos="fade-up" data-aos-delay="150">
        <h3 className="text-3xl font-bold text-yellow-600">Real</h3>
        <p className="text-gray-600 dark:text-gray-400">Home Kitchens</p>
      </div>

      <div data-aos="fade-up" data-aos-delay="300">
        <h3 className="text-3xl font-bold text-yellow-600">Slow</h3>
        <p className="text-gray-600 dark:text-gray-400">Cooking Philosophy</p>
      </div>
    </div>

  </div>

  {/* Background glow */}
  <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-yellow-200 opacity-20 blur-3xl rounded-full"></div>

</div>

{/* =========================
          Intro Text Section
         ========================= */}
      <div className="max-w-4xl mx-auto px-8 py-20 text-center">
        <p
          data-aos="fade-up"
          className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed"
        >
          In a world of fast scrolling and faster recipes,
          StoryDish invites you to pause.
          To cook slowly. To feel deeply.
          To rediscover food as a language of love, culture, and memory.
        </p>
      </div>
{/* Footer */}
  <Footer />
    </div>
  );
}
