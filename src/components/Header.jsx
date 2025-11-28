import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useState } from "react";
import { Link } from "react-router-dom";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Courses", href: "/courses" },
    { name: "Roadmap", href: "/roadmap" },
    { name: "Practice", href: "/practice" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 dark:border-gray-800/80 backdrop-blur-xl bg-white/90 dark:bg-black/80">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative w-10 h-10 bg-gradient-to-br from-[#0ea5e9] to-[#0284c7] rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/20 group-hover:scale-110 transition-all duration-300">
              <span className="text-white font-black text-2xl tracking-tighter">A</span>
            </div>
            <div>
              <span className="text-xl font-black bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                AKS GLOBALTECH
              </span>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wider">Learn • Build • Grow</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="relative px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#0ea5e9] hover:bg-sky-50 dark:hover:bg-sky-900/30 rounded-lg transition-all duration-200 after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-[#0ea5e9] after:transition-all after:duration-300 hover:after:w-3/4"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-3">

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="relative p-2.5 rounded-xl bg-gray-100 dark:bg-gray-900/80 hover:bg-gray-200 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 shadow-inner transition-all duration-300"
              aria-label="Toggle theme"
            >
              <div className="relative w-5 h-5">
                <Sun className={`absolute inset-0 transition-all duration-500 text-yellow-500 ${theme === "dark" ? "rotate-180 opacity-0" : "rotate-0 opacity-100"}`} />
                <Moon className={`absolute inset-0 transition-all duration-500 text-indigo-400 ${theme === "light" ? "-rotate-180 opacity-0" : "rotate-0 opacity-100"}`} />
              </div>
            </button>

            {/* Desktop Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <Link
                to="/sign-in"
                className="px-5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-[#0ea5e9] transition"
              >
                Sign In
              </Link>
              <Link
                to= "/contact"
                className="px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] rounded-xl hover:shadow-xl hover:shadow-sky-500/30 transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-gray-100 dark:bg-gray-900/80 hover:bg-gray-200 dark:hover:bg-gray-800 transition"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="py-6 space-y-4 border-t border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-black/95 backdrop-blur-xl">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-6 py-3 text-lg font-medium text-gray-800 dark:text-gray-200 hover:text-[#0ea5e9] hover:bg-sky-50 dark:hover:bg-sky-900/30 rounded-lg mx-4 transition"
              >
                {link.name}
              </Link>
            ))}

            <div className="flex flex-col space-y-3 px-6 pt-4">
              <button
                onClick={() => { window.location.href = "/signin"; setMobileMenuOpen(false); }}
                className="w-full py-3.5 text-center text-sm font-semibold text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition"
              >
                Sign In
              </button>
              <button
                onClick={() => { window.location.href = "/contact"; setMobileMenuOpen(false); }}
                className="w-full py-3.5 text-center text-sm font-bold text-white bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] rounded-xl shadow-lg hover:shadow-sky-500/40 transition"
              >
                Get Started Free
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}