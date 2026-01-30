
export default function ThemeToggle() {
  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-2 rounded-full text-sm
                 bg-gray-200 dark:bg-gray-800
                 text-black dark:text-white
                 transition"
    >
      🌙 / ☀️
    </button>
  );
}
