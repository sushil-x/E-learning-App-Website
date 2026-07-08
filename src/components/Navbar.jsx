 import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-white tracking-wide cursor-pointer hover:scale-110 transition duration-300">
          SS learning Platform..!
        </h1>

        {/* Navigation */}
        <div className="flex items-center gap-8 text-lg font-medium">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "bg-white text-blue-700 px-4 py-2 rounded-full shadow-md"
                : "text-white hover:bg-white/20 px-4 py-2 rounded-full transition duration-300"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "bg-white text-blue-700 px-4 py-2 rounded-full shadow-md"
                : "text-white hover:bg-white/20 px-4 py-2 rounded-full transition duration-300"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/courses"
            className={({ isActive }) =>
              isActive
                ? "bg-white text-blue-700 px-4 py-2 rounded-full shadow-md"
                : "text-white hover:bg-white/20 px-4 py-2 rounded-full transition duration-300"
            }
          >
            Courses
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "bg-white text-blue-700 px-4 py-2 rounded-full shadow-md"
                : "text-white hover:bg-white/20 px-4 py-2 rounded-full transition duration-300"
            }
          >
            Contact
          </NavLink>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;