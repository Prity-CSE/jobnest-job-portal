import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav className="bg-white dark:bg-slate-900 text-black dark:text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link
          to="/"
          className="text-3xl font-bold text-blue-500"
        >
          💼 JobNest
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-blue-500">
            Home
          </Link>

          <Link to="/jobs" className="hover:text-blue-500">
            Jobs
          </Link>

          <Link to="/saved-jobs" className="hover:text-blue-500">
            ❤️ Saved Jobs
          </Link>

          <Link
            to="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Login
          </Link>

          <button
            onClick={toggleTheme}
            className="bg-slate-700 text-white px-4 py-2 rounded-lg"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;