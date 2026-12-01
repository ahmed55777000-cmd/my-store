import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useEffect, useState } from "react";

const Header = ({ cart }) => {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);
  return (
    <div className="w-full bg-blue-600 dark:bg-gray-800 p-3 rounded-md shadow-md mt-4 flex items-center justify-between transition-colors duration-300">
      <Link to="/cart" className="relative inline-block cursor-pointer">
        <FaShoppingCart className="text-2xl text-white dark:text-gray-100" />
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-blue-600 dark:border-gray-800">
          {cart.length}
        </span>
      </Link>
      <Link
        to="/"
        className="text-white mr-8 text-xl font-bold hover:text-red-400 transition duration-200"
      >
        الي المتجر
      </Link>
      <button
        onClick={() => setIsDark(!isDark)}
        className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 shadow"
      >
        {isDark ? "☀️" : "🌙"}
      </button>
    </div>
  );
};

export default Header;
