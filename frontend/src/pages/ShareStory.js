// src/pages/ShareStory.js
import "./ShareStory.css";
import storyHero from "../assets/story-hero.jpg";
import { useNavigate } from "react-router-dom";

export default function ShareStory() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const story = e.target.story.value.trim();

    // Optional JS Fix – Small Input Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || !email || !story) {
      alert("❌ Please fill all fields!");
      return;
    }
    if (name.length < 2) {
      alert("❌ Name must be at least 2 characters.");
      return;
    }
    if (!emailPattern.test(email)) {
      alert("❌ Please enter a valid email address.");
      return;
    }
    if (story.length < 10) {
      alert("❌ Story must be at least 10 characters long.");
      return;
    }

    try {
      const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

     const res = await fetch(`${process.env.REACT_APP_API_URL}/api/story`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, email, story })
});


      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Something went wrong");

      alert("✨ Your story has been submitted successfully!");
      e.target.reset();
    } catch (error) {
      console.error(error);
      alert("❌ Failed to submit story. Please check server or database.");
    }
  };

  return (
    <div className="share-story-page">
      {/* Background */}
      <div
        className="story-bg"
        style={{ backgroundImage: `url(${storyHero})` }}
      />

      <section className="story-full">
        <div className="story-overlay">
          {/* Back Button */}
          <button className="back-btn" onClick={() => navigate("/stories")}>
            ← Back to Stories
          </button>

          {/* LEFT TEXT */}
          <div className="story-text">
            <h1>
              Open Your <span>Story</span>
            </h1>
            <p>
              Every dish has a memory.<br />
              Every recipe carries emotion.<br />
              Let the world taste your story.
            </p>
          </div>

          {/* RIGHT FORM */}
          <form className="story-form" onSubmit={handleSubmit}>
            <h2>Share Your Story</h2>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <textarea
              name="story"
              placeholder="Tell your story..."
              rows="5"
              required
            ></textarea>
            <button type="submit">Submit Story ✨</button>
            <p className="note">
              Your story will be reviewed before publishing.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
