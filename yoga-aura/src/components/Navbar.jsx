import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { getUserFromToken } from "../utils/getUserFromToken";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    setUser(getUserFromToken());

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 shadow backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Left: Logo + Links */}
        <div className="flex items-center gap-10">
          <a
            href="#"
            className="text-2xl font-display font-bold text-green-700"
          >
            YogAura
          </a>

          <ul className="hidden md:flex gap-8 text-sm font-semibold">
            <a
              href="#"
              className="text-green-700 hover:text-green-900 transition-colors duration-300"
            >
              Home
            </a>
            <a
              href="#programs"
              className="text-green-700 hover:text-green-900 transition-colors duration-300"
            >
              Programs
            </a>
            <a
              href="#instructors"
              className="text-green-700 hover:text-green-900 transition-colors duration-300"
            >
              Instructors
            </a>
          </ul>
        </div>

        {/* Right: Login or Profile */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm font-medium text-green-800">
                Hi, {user.name || user.email}
              </span>
              <button
                onClick={handleLogout}
                className="px-5 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition shadow"
              >
                Logout
              </button>
            </>
          ) : (
            <a
              href="/login"
              className="px-5 py-2 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 shadow transition duration-300"
            >
              Login
            </a>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <Menu className="w-6 h-6 text-green-700" />
        </div>
      </div>
    </motion.nav>
  );
}
