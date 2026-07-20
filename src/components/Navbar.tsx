import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { School, Menu, X, Sun, Moon, Search, LogIn, LayoutDashboard } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
}

export default function Navbar({
  darkMode,
  setDarkMode,
  searchQuery,
  setSearchQuery,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith("/admin");
  const isAuthenticated = !!localStorage.getItem("admin_token");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-md border-b border-slate-200/50 dark:border-slate-800/50"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="flex items-center gap-2 group"
              id="navbar-brand"
            >
              <div className="p-2.5 rounded-xl bg-green-500 text-white shadow-md shadow-green-500/20 group-hover:scale-110 transition-transform">
                <School className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-tight text-slate-800 dark:text-slate-100">
                  Apex Academy
                </span>
                <span className="text-[10px] font-mono tracking-widest text-slate-500 dark:text-slate-400 uppercase">
                  Excellence in Education
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav Items */}
          {!isAdminPage && (
            <div className="hidden md:flex items-center gap-6">
              {[
                { name: "About", id: "about" },
                { name: "Facilities", id: "facilities" },
                { name: "Courses", id: "courses" },
                { name: "Teachers", id: "teachers" },
                { name: "Gallery", id: "gallery" },
                { name: "Events", id: "events" },
                { name: "Notices", id: "notices" },
                { name: "FAQ", id: "faq" },
              ].map((item) => (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className="font-sans text-sm font-medium text-slate-600 hover:text-green-500 dark:text-slate-300 dark:hover:text-green-400 cursor-pointer transition-colors"
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-4">
            {/* Search Input */}
            {!isAdminPage && (
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-48 xl:w-60 pl-9 pr-4 py-1.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 dark:text-slate-200 transition-all"
                />
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              </div>
            )}

            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl text-slate-500 hover:text-green-500 dark:text-slate-400 dark:hover:text-green-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme Mode"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Dashboard or Login */}
            {isAuthenticated ? (
              <Link
                to="/admin"
                id="dashboard-btn"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-white bg-green-600 hover:bg-green-500 shadow-md shadow-green-600/15 transition-all hover:-translate-y-0.5"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Admin Panel</span>
              </Link>
            ) : (
              <Link
                to="/admin"
                id="login-btn"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-green-600 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-all"
              >
                <LogIn className="h-4 w-4" />
                <span>Admin Login</span>
              </Link>
            )}

            {/* Quick Action Button */}
            {!isAdminPage && (
              <button
                id="quick-admission-btn"
                onClick={() => handleNavClick("admission")}
                className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 shadow-lg shadow-slate-900/10 dark:shadow-none cursor-pointer transition-all hover:-translate-y-0.5"
              >
                Admission Open
              </button>
            )}
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              id="mobile-theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden animate-fade-in bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {!isAdminPage && (
              <div className="pb-3 relative">
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl text-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-green-500"
                />
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              </div>
            )}

            {!isAdminPage &&
              [
                { name: "About Us", id: "about" },
                { name: "Campus Facilities", id: "facilities" },
                { name: "Our Courses", id: "courses" },
                { name: "Faculty Members", id: "teachers" },
                { name: "Photo Gallery", id: "gallery" },
                { name: "Upcoming Events", id: "events" },
                { name: "Important Notices", id: "notices" },
                { name: "F.A.Q", id: "faq" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-green-500 dark:hover:text-green-400"
                >
                  {item.name}
                </button>
              ))}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-3">
              {isAuthenticated ? (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-base font-semibold text-white bg-green-600 hover:bg-green-500"
                >
                  <LayoutDashboard className="h-5 w-5" />
                  <span>Go to Admin Panel</span>
                </Link>
              ) : (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  <LogIn className="h-5 w-5" />
                  <span>Admin Login</span>
                </Link>
              )}

              {!isAdminPage && (
                <button
                  onClick={() => handleNavClick("admission")}
                  className="w-full py-3 rounded-xl text-base font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 text-center"
                >
                  Submit Admission Form
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
