import { useState } from "react";
import { Link } from "react-router";
import { FiMenu, FiX, FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", link: "/" },
    { name: "Products", link: "/#products" },
    { name: "Categories", link: "/#categories" },
    { name: "About", link: "/#footer" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8">
        {/* Main Header */}
        <div className="min-h-14 sm:min-h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight shrink-0"
          >
            Product<span className="text-blue-500">Zone</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.link}
                className="text-xs xl:text-sm font-medium text-gray-300 hover:text-white transition"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center bg-gray-700 rounded-lg px-2 sm:px-3 py-2 flex-1 max-w-xs">
            <FiSearch className="text-gray-400 shrink-0" size={17} />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-transparent outline-none text-xs sm:text-sm text-white placeholder-gray-400 ml-2"
            />
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-3 sm:gap-4 lg:gap-5">
            <button
              className="text-gray-300 hover:text-white transition"
              aria-label="Account"
            >
              <FiUser className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              className="relative text-gray-300 hover:text-white transition"
              aria-label="Shopping cart"
            >
              <FiShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[9px] sm:text-[10px] w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-white p-1"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : (
                <FiMenu className="w-5 h-5 sm:w-6 sm:h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <div className="flex items-center bg-gray-700 rounded-lg px-3 py-2">
            <FiSearch className="text-gray-400 shrink-0" size={17} />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-transparent outline-none text-xs sm:text-sm text-white placeholder-gray-400 ml-2"
            />
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="lg:hidden border-t border-gray-800 py-2 sm:py-3">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.link}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 sm:py-3 px-2 text-sm sm:text-base text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;
