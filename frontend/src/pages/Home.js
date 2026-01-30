import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";


export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black
                    text-black dark:text-white transition">

      <Navbar />

      {/* HERO SECTION */}
      <section className="px-8 mt-24 max-w-4xl mx-auto"
               data-aos="fade-up">
        <h1 className="text-5xl font-light leading-tight">
          Every recipe has a story.
          <br />
          <span className="opacity-60">
            We help you read it slowly.
          </span>
        </h1>

        <p className="mt-6 text-lg opacity-70">
          StoryDish transforms everyday recipes into meaningful
          storytelling experiences — calm, personal, and timeless.
        </p>
      </section>

      {/* FEATURED RECIPES */}
      <section className="px-8 mt-32 max-w-4xl mx-auto space-y-20">

        <div data-aos="fade-up">
          <Link to="/recipe/1">
            <h2 className="text-3xl font-medium">
              Grandma’s Rasam
            </h2>
            <p className="mt-3 opacity-70">
              A warm bowl that carried comfort through
              rainy evenings and quiet kitchens.
            </p>
          </Link>
        </div>

        <div data-aos="fade-up">
          <Link to="/recipe/2">
            <h2 className="text-3xl font-medium">
              Temple Pongal
            </h2>
            <p className="mt-3 opacity-70">
              Slow-cooked with devotion, ghee, and
              stories whispered in prayer halls.
            </p>
          </Link>
        </div>

      </section>
      {/* Footer */}
  <Footer />

    </div>
  );
}
