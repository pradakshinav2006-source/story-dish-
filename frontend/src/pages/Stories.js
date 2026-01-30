import { useEffect, useState, useRef } from "react";
import Navbar from "../components/Navbar";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Stories.css";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";



// Intro image
import introStory from "../assets/intro-story.jpg";

// Story images
import coffeeStory from "../assets/story-coffee.jpg";
import curryStory from "../assets/story-curry.jpg";
import breadStory from "../assets/story-bread.jpg";
import saladStory from "../assets/story-salad.jpg";
import dessertStory from "../assets/story-dessert.jpg";

// Chef images
import chef1 from "../assets/chef1.jpg";
import chef2 from "../assets/chef2.jpg";
import chef3 from "../assets/chef3.jpg";

// Cinematic images
import cinematic1 from "../assets/cinematic1.jpg";
import cinematic2 from "../assets/cinematic2.jpg";
import cinematic3 from "../assets/cinematic3.jpg";
import cinematic4 from "../assets/cinematic4.jpg";

export default function Stories() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const categories = [
    { name: "All", icon: "🍽️" },
    { name: "Breakfast", icon: "☕" },
    { name: "Lunch", icon: "🍛" },
    { name: "Dinner", icon: "🔥" },
    { name: "Dessert", icon: "🍰" },
    { name: "Healthy", icon: "🥗" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeStory, setActiveStory] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalStyle, setModalStyle] = useState({});
  const cardRefs = useRef({});
  const [cinematicImage, setCinematicImage] = useState(cinematic1);
  const navigate = useNavigate();
  const doorRef = useRef(null);
  const [activeCinematic, setActiveCinematic] = useState(0);
  const [activeImage, setActiveImage] = useState(cinematic1);


  const stories = [
    {
      title: "A Morning with Filter Coffee ☕",
      image: coffeeStory,
      description:
        "The aroma arrives before the sun 🌅. Steel tumblers clink. Conversations begin slowly, just like the brew.",
      tag: "Breakfast",
      author: "Chef Arjun",
      avatar: chef1,
      reactions: { heart: 25, wow: 10 },
    },
    {
      title: "Sunday Chicken Curry 🍛",
      image: curryStory,
      description:
        "A ritual louder than the pressure cooker 🔥. Laughter, spice, and impatience fill the house.",
      tag: "Lunch",
      author: "Chef Meera",
      avatar: chef2,
      reactions: { heart: 40, wow: 15 },
    },
    {
      title: "Baking Fresh Bread 🍞",
      image: breadStory,
      description:
        "Hands dusted with flour 🤲, warmth from the oven, and the smell that brings everyone together.",
      tag: "Breakfast",
      author: "Chef Arjun",
      avatar: chef1,
      reactions: { heart: 30, wow: 5 },
    },
    {
      title: "Crispy Garden Salad 🥗",
      image: saladStory,
      description:
        "Fresh greens 🥬, colorful veggies 🌶️, and a drizzle of zesty dressing.",
      tag: "Healthy",
      author: "Chef Meera",
      avatar: chef2,
      reactions: { heart: 18, wow: 8 },
    },
    {
      title: "Chocolate Lava Cake 🍫",
      image: dessertStory,
      description:
        "Rich chocolate 🍫, molten center 🔥, indulgence in every bite.",
      tag: "Dessert",
      author: "Chef Arjun",
      avatar: chef1,
      reactions: { heart: 50, wow: 20 },
    },
  ];

  const chefs = [
    {
      name: "Chef Arjun",
      specialty: "Breakfast & Desserts",
      image: chef1,
      description:
        "Master of artisan breads and decadent desserts, bringing warmth to every morning.",
      icons: ["🍰", "🥐", "☕"],
    },
    {
      name: "Chef Meera",
      specialty: "Lunch & Healthy Dishes",
      image: chef2,
      description:
        "Expert in vibrant and wholesome meals, turning everyday lunch into a gourmet experience.",
      icons: ["🥗", "🍛", "🥪"],
    },
    {
      name: "Chef Priya",
      specialty: "Gourmet & Exotic",
      image: chef3,
      description:
        "Fusion enthusiast blending global flavors into exquisite, unforgettable dishes.",
      icons: ["🍣", "🥘", "🍤"],
    },
  ];

  const filteredStories =
    selectedCategory === "All"
      ? stories
      : stories.filter((story) => story.tag === selectedCategory);

  const openModal = (story, idx) => {
    const card = cardRefs.current[idx];
    if (card) {
      const rect = card.getBoundingClientRect();
      setModalStyle({
        top: rect.top + "px",
        left: rect.left + "px",
        width: rect.width + "px",
        height: rect.height + "px",
      });
    }
    setActiveStory(story);
    setTimeout(() => setModalVisible(true), 10);
  };

  const closeModal = () => {
    setModalVisible(false);
    setTimeout(() => setActiveStory(null), 400);
  };

  // Cinematic scroll effect
useEffect(() => {
    const blocks = document.querySelectorAll(".cinematic-block");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            const img = entry.target.dataset.img;

            setActiveCinematic(index);
            setActiveImage(img);
          }
        });
      },
      { threshold: 0.6 }
    );

    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);




  return (
    <div className="stories-page">
      <Navbar />
      <div className="max-w-7xl mx-auto px-8 py-16">
        {/* Intro Section */}
        <div className="grid md:grid-cols-2 gap-14 items-center mb-24">
          <div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              <span data-aos="fade-up" className="block text-yellow-600">
                Stories
              </span>
              <span
                data-aos="fade-up"
                data-aos-delay="200"
                className="block text-gray-900 dark:text-white"
              >
                From Real Kitchens
              </span>
              <span
                data-aos="fade-up"
                data-aos-delay="400"
                className="block text-yellow-600"
              >
                Real Hearts
              </span>
            </h1>
            <p
              data-aos="fade-up"
              data-aos-delay="600"
              className="text-gray-700 dark:text-gray-300 text-lg max-w-xl"
            >
              RecipeTales is where food becomes memory. From quiet morning
              coffees to loud family lunches, every dish carries a story worth
              sharing.
            </p>
          </div>
          <div
            data-aos="fade-left"
            className="relative rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={introStory}
              alt="Kitchen story"
              className="w-full h-[420px] object-cover"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-16">
          <div className="flex flex-wrap gap-3 px-6 py-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-full shadow-xl">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300
                  ${
                    selectedCategory === cat.name
                      ? "bg-gradient-to-r from-yellow-400 to-orange-400 text-black scale-110 shadow-lg"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:scale-105"
                  }`}
              >
                <span className="text-lg">{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredStories.map((story, idx) => (
            <div
              key={idx}
              ref={(el) => (cardRefs.current[idx] = el)}
              data-aos={idx % 2 === 0 ? "fade-right" : "fade-left"}
              onClick={() => openModal(story, idx)}
              className="cursor-pointer rounded-xl overflow-hidden shadow-2xl bg-white dark:bg-gray-900 transform transition duration-500 hover:-translate-y-3 hover:scale-105 story-card"
            >
              <img
                src={story.image}
                alt={story.title}
                className="w-full h-64 object-cover story-image"
              />
              <div className="p-4">
                <span className="inline-block mb-2 bg-yellow-400 text-black text-xs px-3 py-1 rounded-full">
                  {story.tag}
                </span>
                <h3 className="font-semibold text-lg mb-2">{story.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {story.description}
                </p>

                {/*avatar*/}
<div className="flex items-center mt-4">
  {/* Avatar Container */}
  <div
    className="
      w-10 h-10
      sm:w-10 sm:h-10
      md:w-8 md:h-8
      rounded-full
      overflow-hidden
      bg-gray-200
      flex items-center justify-center
      mr-2
      flex-shrink-0
    "
  >
    <img
      src={story.avatar}
      alt={story.author}
      className="
        w-full h-full
        rounded-full
        md:object-cover    /* laptop & tablet: crop to fill */
        object-contain    /* mobile: full image fits */
      "
    />
  </div>

  <span className="text-sm sm:text-base md:text-sm font-semibold">
    {story.author}
  </span>
</div>




                <div className="flex gap-4 mt-3 text-sm">
                  ❤️ {story.reactions.heart} 😮 {story.reactions.wow}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {activeStory && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{
              backgroundColor: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(5px)",
              opacity: modalVisible ? 1 : 0,
              transition: "opacity 0.45s ease-in-out",
            }}
          >
            <div
              className="relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl"
              style={{
                position: "absolute",
                top: modalVisible ? "50%" : modalStyle.top,
                left: modalVisible ? "50%" : modalStyle.left,
                width: modalVisible ? "80%" : modalStyle.width,
                maxWidth: "600px",
                height: modalVisible ? "auto" : modalStyle.height,
                transform: modalVisible
                  ? "translate(-50%, -50%) scale(1)"
                  : "translate(0, 0) scale(0.5)",
                transition:
                  "all 0.45s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.45s ease-in-out",
              }}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-2xl text-white bg-black/40 rounded-full w-10 h-10 flex items-center justify-center hover:scale-110"
              >
                ✕
              </button>

              <img
                src={activeStory.image}
                alt={activeStory.title}
                className="w-full h-72 object-cover"
              />

              <div className="p-6">
                <span className="inline-block mb-3 bg-yellow-400 text-black text-sm px-4 py-1 rounded-full">
                  {activeStory.tag}
                </span>
                <h2 className="text-3xl font-bold mb-4">{activeStory.title}</h2>
                <p className="text-gray-700 dark:text-gray-300 text-lg mb-6 leading-relaxed">
                  {activeStory.description}
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={activeStory.avatar}
                    alt={activeStory.author}
                    className="w-10 h-10 rounded-full"
                  />
                  <span className="font-semibold">{activeStory.author}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Chef Spotlight Section */}
        <div className="mt-32 max-w-7xl mx-auto px-8">
          <h2
            className="text-4xl font-bold text-center mb-12"
            data-aos="fade-up"
          >
            <span className="text-yellow-500">Chef</span>{" "}
            <span className="text-orange-500">Spotlight</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {chefs.map((chef, idx) => (
              <div
                key={idx}
                data-aos={idx % 2 === 0 ? "fade-right" : "fade-left"}
                className="chef-card relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden transform transition duration-500 hover:scale-105 hover:-translate-y-3 cursor-pointer"
              >
                {/* Floating icons */}
                <div className="absolute top-2 right-2 flex gap-2 opacity-0 chef-icons">
                  {chef.icons.map((icon, i) => (
                    <span key={i}>{icon}</span>
                  ))}
                </div>

                {/* Chef Image */}
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-64 object-cover"
                />

                {/* Chef Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2">{chef.name}</h3>
                  <p className="text-yellow-600 font-medium mb-2">
                    {chef.specialty}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    {chef.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
{/* CINEMATIC STORY SECTION */}
 <section className="cinematic-section">
      <div className="cinematic-wrapper">
        {/* LEFT — STICKY IMAGE */}
        <div className="cinematic-image">
          <img
            src={activeImage}
            alt="Cinematic Story"
            className="cinematic-img"
          />
        </div>

        {/* RIGHT — SCROLL CONTENT */}
        <div className="cinematic-content">
          <div
            className={`cinematic-block ${
              activeCinematic === 0 ? "active" : ""
            }`}
            data-img={cinematic1}
            data-index="0"
          >
            <h3>Where Every Flavor Begins</h3>
            <p>
              Food begins long before it is cooked.
              <span className="extra-line">
                In the quiet moments before the flame is lit.
              </span>
            </p>
          </div>

          <div
            className={`cinematic-block ${
              activeCinematic === 1 ? "active" : ""
            }`}
            data-img={cinematic2}
            data-index="1"
          >
            <h3>Hands That Remember</h3>
            <p>
              Hands remember more than measurements.
              <span className="extra-line">
                They carry generations of instinct.
              </span>
            </p>
          </div>

          <div
            className={`cinematic-block ${
              activeCinematic === 2 ? "active" : ""
            }`}
            data-img={cinematic3}
            data-index="2"
          >
            <h3>A Taste That Travels</h3>
            <p>
              A single bite bends time.
              <span className="extra-line">
                Carrying us across places and years.
              </span>
            </p>
          </div>

          <div
            className={`cinematic-block ${
              activeCinematic === 3 ? "active" : ""
            }`}
            data-img={cinematic4}
            data-index="3"
          >
            <h3>When Stories Are Shared</h3>
            <p>
              Stories grow richer when shared.
              <span className="extra-line">
                Becoming memories for someone else.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>






{/* Story Door CTA Section */}
<section className="story-door-section" data-aos="fade-up">
  <div className="story-door-wrapper">
    <div className="door-frame">
      <div className="door-light"></div>

      <div className="door-content">
        <h2>
          The Door to Your <span>Story</span>
        </h2>

        <p>
          Every kitchen holds a memory.<br />
          Every recipe carries a voice.<br />
          Step inside — and let yours be heard.
        </p>

        <button
          className="door-btn"
          onClick={() => navigate("/share-story")}
        >
          Open the Door 🚪
        </button>
      </div>
    </div>
  </div>
</section>





      </div>
      {/* Footer */}
  <Footer />
    </div>
  );
}
