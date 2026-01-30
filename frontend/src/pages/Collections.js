import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


// Images
import rainyDay from "../assets/collections/rainy-day.jpg";
import summerRefresh from "../assets/collections/summer-refresh.jpg";
import festiveFeast from "../assets/collections/festive-feast.jpg";
import quickWeeknight from "../assets/collections/quick-weeknight.jpg";
import sweetParadise from "../assets/collections/sweet-paradise.jpg";
import globalFlavors from "../assets/collections/global-flavors.jpg";
import heroImage from "../assets/collections/hero-collections.jpg";

// Collections data
const collections = [
  {
    title: "Cozy Rainy Day Bites",
    image: rainyDay,
    description: "Comfort foods to warm your soul on a rainy day.",
    tip: "Add extra spices to your soups for that homely feel.",
    stats: "6 Recipes | Avg Prep: 30 mins | Loved by 1.2k users",
    pairing: "Perfect with our Hot Beverages Collection",
    bubbleColor: "bg-yellow-300",
    recipes: [
      "Tomato Soup",
      "Cheesy Grilled Sandwich",
      "Hot Chocolate",
      "Veggie Pasta",
      "Pumpkin Pie",
      "Cinnamon Rolls",
    ],
  },
  {
    title: "Summer Refreshers",
    image: summerRefresh,
    description: "Light and refreshing recipes to beat the summer heat.",
    tip: "Use fresh fruits and herbs to keep it vibrant and tasty.",
    stats: "5 Recipes | Avg Prep: 15 mins | Loved by 900 users",
    pairing: "Try with our Iced Drinks Collection",
    bubbleColor: "bg-orange-300",
    recipes: ["Mango Smoothie", "Fruit Salad", "Iced Tea", "Cucumber Salad", "Lemonade"],
  },
  {
    title: "Festive Feast Delights",
    image: festiveFeast,
    description: "Celebrate festivals with these indulgent treats.",
    tip: "Use premium ingredients for that authentic festive taste.",
    stats: "8 Recipes | Avg Prep: 45 mins | Loved by 2k users",
    pairing: "Goes well with our Dessert Specials Collection",
    bubbleColor: "bg-red-300",
    recipes: [
      "Roast Chicken",
      "Gingerbread Cookies",
      "Stuffed Peppers",
      "Pumpkin Pie",
      "Fruit Cake",
      "Mashed Potatoes",
      "Gravy Sauce",
      "Festive Punch",
    ],
  },
  {
    title: "Quick & Easy Weeknight Meals",
    image: quickWeeknight,
    description: "Tasty meals you can whip up in 30 minutes.",
    tip: "Keep pre-chopped veggies handy for faster cooking.",
    stats: "7 Recipes | Avg Prep: 20 mins | Loved by 1.5k users",
    pairing: "Pair with our Healthy Snacks Collection",
    bubbleColor: "bg-green-300",
    recipes: ["Stir Fry Veggies", "Omelette", "Chicken Wrap", "Pasta Salad", "Smoothie Bowl", "Quesadilla", "Soup"],
  },
  {
    title: "Sweet Tooth Paradise",
    image: sweetParadise,
    description: "Indulge in decadent desserts and sweet treats.",
    tip: "Balance sweetness with a hint of citrus for freshness.",
    stats: "6 Recipes | Avg Prep: 35 mins | Loved by 2.5k users",
    pairing: "Try with Coffee & Beverages Collection",
    bubbleColor: "bg-pink-300",
    recipes: ["Chocolate Cake", "Cupcakes", "Macarons", "Cheesecake", "Brownies", "Tiramisu"],
  },
  {
    title: "Global Flavors Journey",
    image: globalFlavors,
    description: "Explore recipes from around the world in your kitchen.",
    tip: "Don’t be afraid to experiment with spices and sauces.",
    stats: "10 Recipes | Avg Prep: 40 mins | Loved by 1.8k users",
    pairing: "Complement with Our Chef’s Spotlight Collections",
    bubbleColor: "bg-blue-300",
    recipes: [
      "Sushi",
      "Tacos",
      "Paella",
      "Curry",
      "Falafel",
      "Dim Sum",
      "Pizza",
      "Pasta Carbonara",
      "Ratatouille",
      "Baklava",
    ],
  },
];

const StaggeredText = ({ text, delay = 0 }) => {
  const words = text.split(" ");
  return (
    <span className="inline-block">
      {words.map((word, index) => (
        <span
          key={index}
          data-aos="fade-up"
          data-aos-delay={delay + index * 120}
          className="inline-block mr-2"
        >
          {word}
        </span>
      ))}
    </span>
  );
};

const Collections = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [activeRecipe, setActiveRecipe] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-out-cubic" });
  }, []);

  const fanPositions = [
    { x: -140, y: -60 },
    { x: 140, y: -50 },
    { x: -100, y: 80 },
    { x: 100, y: 100 },
    { x: 0, y: 140 },
    { x: 0, y: -120 },
  ];

  return (
    <div className="min-h-screen bg-[#fffbe8]">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-yellow-50 to-white min-h-[60vh] sm:min-h-[600px] overflow-hidden">
        <div className="max-w-7xl mx-auto px-<8 py-12">
          <div className="grid md:grid-cols-2 gap-10 items-center text-center md:text-left">
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
                <span data-aos="fade-up" className="block text-yellow-600">
                  Collections
                </span>
                <span data-aos="fade-up" data-aos-delay="150" className="block text-gray-900">
                  From Real Kitchens
                </span>
                <span data-aos="fade-up" data-aos-delay="300" className="block text-yellow-600">
                  Real Flavors
                </span>
              </h1>
              <p data-aos="fade-up" data-aos-delay="450" className="text-gray-700 text-lg max-w-xl">
                Curated recipes crafted with stories, moods, and unforgettable tastes.
              </p>
            </div>

            <div data-aos="zoom-in" className="relative rounded-3xl overflow-hidden shadow-2xl animate-[float_6s_ease-in-out_infinite]">
             <img
  src={heroImage}
  alt="Collections Hero"
  className="w-full h-[260px] sm:h-[420px] object-cover"
/>

            </div>
          </div>
        </div>
      </div>

      {/* Collections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div className="text-center mb-20">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            <span className="block text-yellow-600">
              <StaggeredText text="Taste the Tales" />
            </span>
            <span className="block text-gray-900 mt-2">
              <StaggeredText text="Curated Flavors" delay={300} />
            </span>
          </h1>
        </div>

        {collections.map((col, index) => (
          <div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 120}
            className={`flex flex-col lg:flex-row items-center gap-10 ${
              index % 2 !== 0 ? "lg:flex-row-reverse" : ""
            }`}
          >
           <div
  data-aos="zoom-out"
  className="lg:w-1/2 overflow-hidden rounded-3xl shadow-xl"
>
  <img
    src={col.image}
    alt={col.title}
    className="rounded-3xl object-cover w-full h-64 sm:h-96 transform scale-110 transition duration-[1200ms] hover:scale-105"
  />
</div>


            <div className="lg:w-1/2 space-y-4 relative">
  <h2 className="text-3xl font-bold">{col.title}</h2>
  <p className="text-gray-700">{col.description}</p>
  <p className="italic text-gray-500">Tip: {col.tip}</p>
  <p className="text-gray-600">{col.stats}</p>
  <p className="text-gray-800 font-semibold">{col.pairing}</p>

  <button
    onClick={() => {
      setOpenIndex(openIndex === index ? null : index);
      setActiveRecipe(null);
    }}
    className="mt-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2 rounded-full shadow-lg hover:scale-105 transition"
  >
    {openIndex === index ? "Hide Recipes" : "View Recipes"}
  </button>
{/* Fan bubbles with mild pastel colors, placed above content */}
{openIndex === index && (
  <div className="relative mt-12 flex justify-center items-center h-48">
    {col.recipes.map((recipe, i) => {
      const isActive = activeRecipe === recipe;
      const angle = (i / col.recipes.length) * Math.PI - Math.PI / 2; // fan shape
      const radius = 120; // distance from center

      // Mild pastel colors per collection
      const bubbleColors = {
        "Cozy Rainy Day Bites": "#fcefcf",
        "Summer Refreshers": "#e0f7fa",
        "Festive Feast Delights": "#fff3e0",
        "Quick & Easy Weeknight Meals": "#f3e5f5",
        "Sweet Tooth Paradise": "#ffe0e0",
        "Global Flavors Journey": "#e8f5e9",
      };
      const bgColor = bubbleColors[col.title] || "#fcefcf";

      return (
        <div
          key={i}
          className={`absolute cursor-pointer w-32 h-32 rounded-full flex items-center justify-center shadow-md text-center p-3 transition-all duration-400 ${
            isActive ? "z-30 scale-110" : "opacity-90 hover:opacity-100 scale-95"
          }`}
          style={{
            backgroundColor: bgColor,
            transform: `translate(${radius * Math.cos(angle)}px, ${radius * Math.sin(angle)}px)`,
          }}
          onClick={() => setActiveRecipe(isActive ? null : recipe)}
        >
          {!isActive && <span className="font-semibold text-sm">{recipe}</span>}

          {/* Recipe card replaces bubble on click */}
          {isActive && (
            <div className="absolute inset-0 w-32 h-32 p-3 bg-white rounded-2xl shadow-lg flex flex-col items-center justify-center text-center animate-[fadeIn_200ms_ease-in-out] border border-gray-200">
              <button
                className="absolute top-1 right-1 text-gray-500 hover:text-red-500"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveRecipe(null);
                }}
              >
                ✕
              </button>
              <img
                src={col.image}
                alt={recipe}
                className="h-16 w-full object-cover rounded-lg mb-1 border border-gray-100 shadow-sm"
              />
              <p className="font-semibold text-gray-800 text-sm">{recipe}</p>
              <p className="text-gray-500 text-xs mt-1">{col.tip}</p>
            </div>
          )}
        </div>
      );
    })}
  </div>
)}


            </div>
          </div>
        ))}
      </div>
      {/* Footer */}
  <Footer />
    </div>
  );
};

export default Collections;
