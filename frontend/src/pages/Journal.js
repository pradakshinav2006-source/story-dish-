import Navbar from "../components/Navbar";
import AOS from "aos";
import "aos/dist/aos.css";
import journalIntro from "../assets/journal-intro.jpg";
import { useEffect, useState, useRef } from "react";
import Footer from "../components/Footer";


import StaggeredText from "../components/StaggeredText";

const journalEntries = [
  {
    title: "Rainy Evening Dosa Batter",
    text: "Didn't write the recipe. Just remember the smell of wet streets and the sound of oil heating.",
    date: "Jan 2025",
    mood: "🌧️ Comfort",
    privacy: "private",
  },
  {
    title: "Burnt Garlic Night",
    text: "Burnt the garlic. Ate it anyway. Some days taste better imperfect.",
    date: "Feb 2025",
    mood: "🔥 Chaos",
    privacy: "shared",
  },
  {
    title: "Amma’s Rasam",
    text: "No measurements. Just instinct. Somehow, it always tasted like home.",
    date: "Mar 2025",
    mood: "💛 Home",
    privacy: "private",
  },
];


  export default function Journal() {

  // ✅ ADD THIS BLOCK HERE (RIGHT AFTER function starts)
  const [revealStrength, setRevealStrength] = useState(0);
  const lastScrollY = useRef(window.scrollY);
  const lastTime = useRef(Date.now());
  

  useEffect(() => {
    const handleScroll = () => {
      const now = Date.now();
      const currentY = window.scrollY;

      const distance = Math.abs(currentY - lastScrollY.current);
      const timeDiff = now - lastTime.current || 1;

      const speed = distance / timeDiff; // px per ms

      // slower scroll → higher reveal
      const strength = Math.max(0, Math.min(1, 1 - speed * 8));

      setRevealStrength(strength);

      lastScrollY.current = currentY;
      lastTime.current = now;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ⬇️ KEEP YOUR EXISTING AOS useEffect BELOW

  
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  
  const getMoodColor = (mood) => {
    if (mood.includes("🌧️")) return "bg-blue-200";
    if (mood.includes("🔥")) return "bg-red-200";
    if (mood.includes("💛")) return "bg-yellow-200";
    return "bg-gray-200";
  };

  return (
    <div className="bg-gradient-to-b from-yellow-50 to-white min-h-screen overflow-x-hidden">

      <Navbar />

      {/* HERO SECTION */}
      <div className="h-[600px] bg-gradient-to-b from-yellow-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              <span data-aos="fade-up" className="block text-yellow-600">
                Journal
              </span>
              <span
                data-aos="fade-up"
                data-aos-delay="150"
                className="block text-gray-900"
              >
                From Real Kitchens
              </span>
              <span
                data-aos="fade-up"
                data-aos-delay="300"
                className="block text-yellow-600"
              >
                Real Memories
              </span>
            </h1>

            <p
              data-aos="fade-up"
              data-aos-delay="450"
              className="text-gray-700 text-lg max-w-xl"
            >
              Notes that never became recipes. Half-remembered meals and moments
              that stayed longer than taste.
            </p>
          </div>

          <div
            data-aos="zoom-in"
            className="rounded-3xl overflow-hidden shadow-2xl animate-[float_6s_ease-in-out_infinite]"
          >
            <img
              src={journalIntro}
              alt="Journal"
              className="w-full h-[420px] object-cover"
            />
          </div>
        </div>
      </div>

      {/* JOURNAL SECTION */}
      <section className="max-w-6xl mx-auto px-6 pb-24 relative overflow-x-hidden">

        {/* HEADING */}
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-6">
          <StaggeredText
            text="Food Memories"
            colors={["text-yellow-600", "text-gray-900"]}
          />
        </h2>

        {/* Privacy Legend */}
        <div
          className="flex justify-center gap-10 mb-14 text-sm text-gray-500"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-red-300 shadow-inner"></span>
            <span>Kept to myself</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-green-300 shadow-inner"></span>
            <span>Shared with others</span>
          </div>
        </div>

        {/* TIMELINE */}
        <div className="relative">
          {/* Central yellow line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 h-full w-1 bg-yellow-200"></div>

          {journalEntries.map((entry, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={idx}
                className={`relative flex w-full mb-16 
    justify-center 
    md:${isLeft ? "justify-start" : "justify-end"}
  `}
                data-aos="fade-up"
                data-aos-delay={idx * 150}
              >
                {/* Connector dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-4 border-yellow-400 bg-white z-10"></div>

{/* Card */}
<div
  className={`relative bg-[#fdf6ec] p-7
    w-[90%] md:w-[45%]
    rounded-xl shadow-2xl
    border-l-4 border-${getMoodColor(entry.mood).replace("bg-", "")}-400
    transition-all duration-700 hover:-translate-y-2
    animate-[float_6s_ease-in-out_infinite]
    text-center md:text-left
    ${isLeft ? "md:mr-auto" : "md:ml-auto md:text-right"}
  `}
>

  {/* Bookmark (stick to outer edge) */}
{/* Bookmark (mobile centered, desktop edge) */}
<div
  className={`absolute 
    top-4 sm:top-10
    left-1/2 sm:left-auto
    -translate-x-1/2 sm:translate-x-0
    w-9 h-24 sm:h-28
    flex items-center justify-center
    text-[11px] font-semibold tracking-widest
    transition-transform duration-500 ease-out
    hover:rotate-[1.5deg] hover:translate-y-[2px]
    ${
      entry.privacy === "private"
        ? "bg-[#ead8bd] text-[#6b3f26]"
        : "bg-[#d7eee7] text-[#2c6b5a]"
    }
  `}
  style={{
    clipPath: "polygon(0 0,100% 0,100% 92%,50% 100%,0 92%)",
    backgroundImage:
      "repeating-linear-gradient(45deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 1px, transparent 1px, transparent 3px)",
    boxShadow:
      "-3px 0 6px rgba(0,0,0,0.12), inset 1px 0 0 rgba(255,255,255,0.35)",

    /* Desktop ONLY positioning */
    right: isLeft ? "-1.2rem" : "auto",
    left: isLeft ? "auto" : "-1.2rem",
  }}
>

  <span
    className="-rotate-90 whitespace-nowrap"
    style={{
      background:
        "linear-gradient(to bottom, currentColor 0%, rgba(0,0,0,0.45) 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}
  >
    {entry.privacy === "private" ? "KEPT" : "RELEASED"}
  </span>
</div>


{/* Connector line from bookmark to center line */}
<div
  className="hidden md:block absolute top-16 h-[2px]"
  style={{
    width: "1.5rem",
    backgroundColor: "#F8B76C", // warm muted orange
    left: isLeft ? "100%" : "auto",
    right: isLeft ? "auto" : "100%",
    transform: isLeft
      ? "rotate(15deg) translateY(0.2rem)"
      : "rotate(-15deg) translateY(0.2rem)",
    transformOrigin: isLeft ? "left center" : "right center",
  }}
></div>




  {/* Mood + Date */}
  <div className="flex justify-between items-center mb-3 text-sm text-gray-500">
    <span className="flex items-center">
      <span
        className={`w-3 h-3 rounded-full mr-2 ${getMoodColor(entry.mood)}`}
      ></span>
      {entry.mood}
    </span>
    <span>{entry.date}</span>
  </div>

  {/* Title */}
  <h3 className="text-2xl italic mb-3 text-gray-800">{entry.title}</h3>

  {/* Text */}
  <p className="text-lg text-gray-700 leading-relaxed font-[Caveat]">
    {entry.text}
  </p>

  {/* Doodles outside card */}
  <div className="absolute -bottom-4 -right-4 text-gray-300 text-lg flex space-x-1">
    <span>✎</span>
    <span>…</span>
    <span>💭</span>
  </div>
</div>


              </div>
            );
          })}
        </div>


      {/* 🌑 UNFINISHED THOUGHTS — INK FROM FOG */}
<section className="mt-40 mb-32 max-w-4xl mx-auto px-6 relative">

  {/* Candle glow */}
  <div
    className="absolute inset-0 -z-10 rounded-full"
    style={{
      background:
        "radial-gradient(circle at center, rgba(250,204,21,0.18), transparent 65%)",
      animation: "candleBreath 5.5s ease-in-out infinite",
      filter: "blur(40px)",
    }}
  />


  {/* Heading — SAME STYLE AS FOOD MEMORIES */}
  <h2 className="text-4xl sm:text-5xl font-bold text-center mb-6">
  <StaggeredText
    text="Unfinished Thoughts"
    colors={["text-yellow-600", "text-gray-900"]}
  />
</h2>


  {/* Divider */}
  <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent mx-auto mb-24" />

  {/* Thoughts */}
  <div className="space-y-28">
    {[
      "Need to ask paati how she seasons the pan…",
      "Why does food taste different at night?",
      "Next time, less salt. Or maybe more patience.",
    ].map((thought, idx) => (
      <div key={idx} className="relative text-center">

        <p
  className="text-lg sm:text-xl font-[Caveat] relative inline-block"
  style={{
    color: "#1f2937", // dark ink gray (Tailwind gray-800)
    transform: `rotate(${idx % 2 === 0 ? -0.4 : 0.4}deg)`,
    textShadow:
      revealStrength > 0.6
        ? "0 0 10px rgba(0,0,0,0.15)"
        : "none",
    transition: "color 0.6s ease, text-shadow 0.6s ease",
  }}
>
  {thought}

  {/* Blinking caret */}
  <span
    className="ml-1 animate-pulse"
    style={{ opacity: revealStrength > 0.7 ? 1 : 0 }}
  >
    |
  </span>
</p>


        {/* Fog overlay — lifts with slow scroll */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, rgba(253,246,236,0.95), rgba(253,246,236,0.7), rgba(253,246,236,0.95))",
            opacity: 1 - revealStrength,
            filter: `blur(${(1 - revealStrength) * 6}px)`,
            transition: "opacity 0.6s ease, filter 0.6s ease",
          }}
        />

        {/* Ink underline — memory stroke */}
        <div
          className="mx-auto mt-4 h-[2px] rounded-full"
          style={{
            width: `${revealStrength * 65}%`,
            background:
              "linear-gradient(to right, transparent, #facc15, transparent)",
            opacity: revealStrength,
            transition: "width 0.8s ease, opacity 0.6s ease",
          }}
        />

        {/* Pause dots — only when foggy */}
        <div
          className="mt-3 text-gray-400 tracking-widest text-sm"
          style={{
            opacity: revealStrength < 0.4 ? 1 : 0,
            transition: "opacity 0.4s ease",
          }}
        >
          · · ·
        </div>

      </div>
    ))}
  </div>

  {/* 🕯️ Quiet Ending — enhanced */}
  <p className="mt-32 text-center text-sm italic relative text-gray-700">
  <span className="relative z-10">
    Some recipes were never meant to be written.
  </span>
  {/* 🌙 Memory Anchor — appears once */}
<p
  className="text-center text-sm italic text-gray-700 max-w-xl mx-auto"
  data-aos="fade"
  data-aos-delay="200"
>
  I didn’t write this to remember.
  <br />
  <span className="text-gray-800 font-medium">
    I wrote it so I wouldn’t forget.
  </span>
</p>


  {/* Soft echo */}
  <span
    className="absolute inset-0 blur-sm opacity-30 text-gray-800"
    aria-hidden
  >
    Some recipes were never meant to be written.
  </span>

  {/* Closing whisper */}
  <span className="block mt-3 text-xs tracking-widest text-yellow-600/70">
    — remembered, not recorded
  </span>
</p>


</section>
{/* Silence Gap — intentional pause */}
<div className="h-24" />

</section>
{/* Footer */}
  <Footer />
    </div>
  );
}
