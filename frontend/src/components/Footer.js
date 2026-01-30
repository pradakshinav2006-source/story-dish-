import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-200">
      <div className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-4 gap-10">
        {/* Logo / About */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-500 mb-4">StoryDish</h2>
          <p className="text-gray-400 text-sm">
            StoryDish is about the journey of cooking — slow, intentional, and full of stories. Join us in celebrating flavors and memories.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="font-semibold mb-4 text-yellow-400">Navigation</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="/" className="hover:text-yellow-500 transition-colors">Home</a></li>
            <li><a href="/collections" className="hover:text-yellow-500 transition-colors">Collections</a></li>
            <li><a href="/experience" className="hover:text-yellow-500 transition-colors">Experience</a></li>
            <li><a href="/stories" className="hover:text-yellow-500 transition-colors">Stories</a></li>
            <li><a href="/contact" className="hover:text-yellow-500 transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Explore / Resources */}
        <div>
          <h3 className="font-semibold mb-4 text-yellow-400">Explore</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="/recipes" className="hover:text-yellow-500 transition-colors">Recipes</a></li>
            <li><a href="/blog" className="hover:text-yellow-500 transition-colors">Blog</a></li>
            <li><a href="/tips" className="hover:text-yellow-500 transition-colors">Cooking Tips</a></li>
            <li><a href="/events" className="hover:text-yellow-500 transition-colors">Events</a></li>
          </ul>
        </div>

        {/* Social / Contact */}
        <div>
          <h3 className="font-semibold mb-4 text-yellow-400">Connect</h3>
          <ul className="space-y-2 text-gray-300">
            <li>Email: <a href="mailto:hello@storydish.com" className="hover:text-yellow-500 transition-colors">hello@storydish.com</a></li>
            <li>Instagram: <a href="https://instagram.com/storydish" target="_blank" rel="noreferrer" className="hover:text-yellow-500 transition-colors">@storydish</a></li>
            <li>Twitter: <a href="https://twitter.com/storydish" target="_blank" rel="noreferrer" className="hover:text-yellow-500 transition-colors">@storydish</a></li>
            <li>Facebook: <a href="https://facebook.com/storydish" target="_blank" rel="noreferrer" className="hover:text-yellow-500 transition-colors">StoryDish</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} StoryDish. All rights reserved.
      </div>
    </footer>
  );
}
