import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import CreateAcc from "./CreateAcc";
import Login from "./Login";
import Logout from "./Logout";
import { useAuth } from "../context/AuthProvider";

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasAccount, setHasAccount] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [authUser] = useAuth(); // user from context

  const toggleForm = () => setHasAccount(!hasAccount);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const linkStyles = `
    text-gray-700 hover:text-blue-600 
    transition-colors duration-300 text-lg font-medium
  `;

  const activeLinkStyles =
    "text-blue-600 border-b-2 border-blue-600 pb-1";

  return (
    <>
      {/* --- Navbar --- */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 shadow-md w-full z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex justify-between h-20 items-center">
            
            {/* Logo */}
            <NavLink
              to="/"
              className="text-2xl font-extrabold tracking-wide text-blue-700"
            >
              Doctors<span className="text-cyan-500">Hub</span>
            </NavLink>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-10">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `${linkStyles} ${isActive ? activeLinkStyles : ""}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/Doctors"
                className={({ isActive }) =>
                  `${linkStyles} ${isActive ? activeLinkStyles : ""}`
                }
              >
                Find Doctors
              </NavLink>
              <NavLink
                to="/Reports"
                className={({ isActive }) =>
                  `${linkStyles} ${isActive ? activeLinkStyles : ""}`
                }
              >
                Reports
              </NavLink>
              <NavLink
                to="/Blogs"
                className={({ isActive }) =>
                  `${linkStyles} ${isActive ? activeLinkStyles : ""}`
                }
              >
                Blogs
              </NavLink>
              
            
              {/* Auth Buttons */}
              {authUser ? (
                <Logout />
              ) : (
                <button
                  onClick={toggleModal}
                  className="px-6 py-2 rounded-md font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-md hover:shadow-lg transition"
                >
                  Login / Signup
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-600 hover:text-blue-700 text-3xl"
              >
                {isOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md pb-4 pt-2 px-6 space-y-3 shadow-lg">
            <NavLink
              to="/"
              className="block text-gray-700 hover:text-blue-600 font-medium"
            >
              Home
            </NavLink>
            <NavLink
              to="/Doctors"
              className="block text-gray-700 hover:text-blue-600 font-medium"
            >
              Find Doctors
            </NavLink>
            <NavLink
              to="/Reports"
              className="block text-gray-700 hover:text-blue-600 font-medium"
            >
              Reports
            </NavLink>
            <NavLink
              to="/Blogs"
              className="block text-gray-700 hover:text-blue-600 font-medium"
            >
              Blogs
            </NavLink>
            
            <div className="pt-3">
              {authUser ? (
                <Logout />
              ) : (
                <button
                  onClick={toggleModal}
                  className="w-full px-6 py-2 rounded-md font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 shadow-md"
                >
                  Login / Signup
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* --- Modal for Login/Signup --- */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md relative border border-gray-200">
            <button
              onClick={toggleModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
              aria-label="Close Modal"
            >
              ✕
            </button>
            <div>
              {hasAccount ? (
                <Login toggleForm={toggleForm} />
              ) : (
                <CreateAcc toggleForm={toggleForm} />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navigation;
