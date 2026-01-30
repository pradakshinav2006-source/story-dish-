import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="
      flex justify-between items-center
      px-8 py-6
      sticky top-0 z-50
      bg-[#fdf6ec]
    ">
      {/* Logo */}
      <Link to="/" className="text-2xl font-semibold">
        StoryDish
      </Link>

      {/* Menu */}
      <div
        className="
          flex gap-6 font-medium
          overflow-x-auto
          whitespace-nowrap
          scrollbar-hide
          md:overflow-visible
          md:whitespace-normal
          items-center
        "
      >
        <Link to="/stories">Stories</Link>
        <Link to="/collections">Collections</Link>
        <Link to="/journal">Journal</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/about">About</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/payment">Support Us</Link>
        

       

        <ThemeToggle />
      </div>
    </nav>
  );
}
