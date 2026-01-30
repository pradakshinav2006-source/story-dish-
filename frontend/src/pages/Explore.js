import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "../components/Footer";


// Hero Image
import heroImage from "../assets/explore-hero.jpg";

// Mood Card Images
import rainy from "../assets/mood-rainy.jpg";
import party from "../assets/mood-party.jpg";
import winter from "../assets/mood-winter.jpg";
import summer from "../assets/mood-summer.jpg";

// User-generated images
import user1 from "../assets/user1.jpg";
import user2 from "../assets/user2.jpg";

export default function Explore() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const [activeMood, setActiveMood] = useState(null);
  const [showRecipes, setShowRecipes] = useState(false);

  // Trending Moods
  const trendingMoods = [
    { title: "Rainy Day Comfort", img: rainy },
    { title: "Celebration Feasts", img: party },
    { title: "Winter Warmers", img: winter },
    { title: "Summer Refreshers", img: summer },
  ];

  // Recipes for each mood
  const moodRecipes = {
    "Rainy Day Comfort": [
      { 
        title: "Tomato Soup", 
        steps: [
          "Chop 5 ripe tomatoes and 1 onion.",
          "Heat 1 tbsp oil in a pan and sauté onions until translucent.",
          "Add tomatoes, 1 tsp salt, and 1/2 tsp black pepper. Cook for 10 minutes.",
          "Blend the mixture until smooth.",
          "Return to pan, add 2 cups vegetable broth, simmer for 10 mins.",
          "Serve hot with a sprinkle of fresh coriander."
        ] 
      },
      { 
        title: "Masala Dosa", 
        steps: [
          "Soak 1 cup rice and 1/4 cup urad dal for 4-6 hours.",
          "Grind to smooth batter and ferment overnight.",
          "Boil 3 potatoes and mash them. Mix with 1 tsp mustard seeds, curry leaves, and turmeric.",
          "Heat a non-stick pan, pour batter and spread thin.",
          "Place potato filling, fold dosa, and serve hot with chutney."
        ] 
      },
    ],
    "Celebration Feasts": [
      {
        title: "Party Pizza",
        steps: [
          "Preheat oven to 220°C (425°F).",
          "Roll out pizza dough on a floured surface.",
          "Spread tomato sauce, sprinkle cheese and toppings.",
          "Bake for 12-15 mins until crust is golden.",
          "Serve hot with chili flakes or oregano."
        ]
      },
      {
        title: "Chocolate Cake",
        steps: [
          "Preheat oven to 180°C (350°F).",
          "Mix 1 cup flour, 1 cup sugar, 1/2 cup cocoa powder, 1 tsp baking powder.",
          "Add 2 eggs, 1/2 cup milk, 1/4 cup oil, mix well.",
          "Pour batter into greased pan, bake 25-30 mins.",
          "Cool and frost with chocolate ganache."
        ]
      },
    ],
    "Winter Warmers": [
      {
        title: "Hot Chocolate",
        steps: [
          "Heat 2 cups milk in a saucepan.",
          "Add 2 tbsp cocoa powder, 2 tsp sugar.",
          "Whisk until smooth and warm.",
          "Top with marshmallows or whipped cream.",
          "Serve hot and enjoy."
        ]
      },
      {
        title: "Cinnamon Rolls",
        steps: [
          "Prepare dough with flour, yeast, milk, and sugar. Let it rise.",
          "Roll dough, spread butter, sprinkle cinnamon and sugar.",
          "Roll tightly, cut into slices.",
          "Bake at 180°C for 20-25 mins.",
          "Glaze with icing sugar and serve warm."
        ]
      },
    ],
    "Summer Refreshers": [
      {
        title: "Mango Smoothie",
        steps: [
          "Peel and chop 2 ripe mangoes.",
          "Add mango, 1 cup yogurt, 1 tbsp honey to blender.",
          "Blend until smooth.",
          "Pour into glasses and serve chilled."
        ]
      },
      {
        title: "Fruit Salad",
        steps: [
          "Chop assorted fruits: apple, banana, orange, kiwi.",
          "Mix fruits in a bowl.",
          "Add a squeeze of lemon and a drizzle of honey.",
          "Serve chilled."
        ]
      },
    ],
  };

  const userRecipes = [
    { img: user1, author: "Samantha", recipe: "Spicy Ramen", mood: "🌧️ Rainy Day" },
    { img: user2, author: "Arjun", recipe: "Party Pizza", mood: "🎉 Celebration" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-yellow-50 to-white h-[600px] overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
                <span data-aos="fade-up" className="block text-yellow-600">Explore</span>
                <span data-aos="fade-up" data-aos-delay="150" className="block text-gray-900">Your Mood, Your Flavor</span>
                <span data-aos="fade-up" data-aos-delay="300" className="block text-yellow-600">Discover Recipes</span>
              </h1>
              <p data-aos="fade-up" data-aos-delay="450" className="text-gray-700 text-lg max-w-xl">
                Browse recipes and stories by mood, season, or celebration — curated just for you.
              </p>
            </div>

            <div data-aos="zoom-in" className="relative rounded-3xl overflow-hidden shadow-2xl animate-[float_6s_ease-in-out_infinite]">
              <img src={heroImage} alt="Explore Hero" className="w-full h-[420px] object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Trending Moods - Cinematic Mood Reveal */}
      <section className="max-w-7xl mx-auto px-8 mt-16 relative">
        <h2 className="text-3xl font-light mb-6" data-aos="fade-up">Trending Moods</h2>

        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide" data-aos="fade-up">
          {trendingMoods.map((mood, idx) => (
            <div
              key={idx}
              className={`min-w-[250px] rounded-xl overflow-hidden shadow-lg cursor-pointer transform transition-all hover:scale-105`}
              onClick={() => { setActiveMood(mood.title); setShowRecipes(false); }}
            >
              <img src={mood.img} alt={mood.title} className="w-full h-40 object-cover" />
              <div className="p-4">
                <h4 className="text-lg font-semibold">{mood.title}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Expanded Mood Section */}
        <AnimatePresence>
          {activeMood && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-md p-6"
            >
             <div
  className="
    bg-white dark:bg-gray-900 
    rounded-3xl shadow-2xl 
    max-w-5xl w-full
    max-h-[90vh] 
    overflow-y-auto
  "
>

                <div className="grid md:grid-cols-2 gap-6 p-6">
                  {/* Left: Mood Info */}
                  <div className="space-y-4 md:overflow-visible overflow-y-auto md:max-h-none max-h-[70vh] pr-2">

                    <h3 className="text-4xl font-bold">{activeMood}</h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      Here’s a quick description for {activeMood}. Click below to see step-by-step recipes.
                    </p>
                    <button
                      onClick={() => setShowRecipes(true)}
                      className="mt-4 px-6 py-2 bg-yellow-500 text-white font-semibold rounded-full hover:bg-yellow-600 transition"
                    >
                      View Recipes
                    </button>
                    <button
  onClick={() => { setActiveMood(null); setShowRecipes(false); }}
  className="
    sticky top-0 z-10
    mt-2 px-6 py-2
    bg-gray-300 dark:bg-gray-700
    text-gray-800 dark:text-white
    font-semibold rounded-full
    hover:bg-gray-400 transition
  "
>
  Close
</button>


                    {/* Recipes Section */}
                    {showRecipes && moodRecipes[activeMood] && (
                      <div className="space-y-4 mt-4">
                        {moodRecipes[activeMood].map((recipe, idx) => (
                          <div key={idx} className="p-4 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-gray-800 rounded-md">
                            <h4 className="font-bold text-lg mb-2">{recipe.title}</h4>
                            <ol className="list-decimal ml-5 text-gray-700 dark:text-gray-300 space-y-1">
                              {recipe.steps.map((step, sidx) => (
                                <li key={sidx}>{step}</li>
                              ))}
                            </ol>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Mood Image */}
                  <div className="relative">
                    <motion.img
                      src={trendingMoods.find(m => m.title === activeMood)?.img}
                      alt={activeMood}
                      className="w-full h-80 md:h-96 object-cover rounded-2xl shadow-lg"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1.2 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* User Generated Recipes */}
      <section className="max-w-7xl mx-auto px-8 mt-16 mb-24">
        <h2 className="text-3xl font-light mb-6" data-aos="fade-up">From Our Kitchens</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {userRecipes.map((user, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <img src={user.img} alt={user.recipe} className="w-full h-60 object-cover" />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <h4 className="text-white font-bold">{user.recipe}</h4>
                <p className="text-white opacity-80">{user.author} • {user.mood}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* Footer */}
  <Footer />
    </div>
  );
}
