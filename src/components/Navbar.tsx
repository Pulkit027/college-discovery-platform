"use client";

import { useTheme } from "./ThemeContext";

export default function Navbar() {
  const { toggleTheme, darkMode } =
    useTheme();

  return (
    <nav className="p-4 bg-gray-900 text-white flex justify-between items-center text-lg">
      <div className="flex gap-6">
        <a href="/">Home</a>
        <a href="/compare">Compare</a>
      </div>

      <button
        onClick={toggleTheme}
        className="bg-blue-600 px-4 py-2 rounded"
      >
        {darkMode
          ? "Light Mode"
          : "Dark Mode"}
      </button>
    </nav>
  );
}