import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";
import { HiMail, HiPhone } from "react-icons/hi";
import  Service1   from './Service/Service1';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const storedUsername = localStorage.getItem('username');
    setIsLoggedIn(!!token);
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUsername('');
  };

  return (
    <header className="bg-white text-blue-500 shadow-md relative z-10">
      {/* Top Bar */}
      <div className="flex flex-wrap md:flex-nowrap w-full h-auto md:h-12">
        <div className="from-green-400 to-green-50 bg-gradient-to-r w-full md:w-3/5 flex flex-wrap items-center px-4 text-black text-xs md:text-sm py-2 md:py-0">
          <span className="text-blue-900 flex flex-wrap space-x-2 md:space-x-4">
            <a href="tel:+14379555710" className="hover:underline cursor-pointer flex items-center space-x-1">
              <HiPhone className="text-xl" />
              <span>+1 (437) 955-5710</span>
            </a>
            <a href="mailto:himanshu@gggnomes.com" className="hover:underline cursor-pointer flex items-center space-x-1">
              <HiMail className="text-xl" />
              <span>himanshu@gggnomes.com</span>
            </a>
          </span>
        </div>

        <div className="from-sky-50 to-sky-600 bg-gradient-to-r w-full md:w-2/5 flex items-center justify-center md:justify-end px-4 text-white text-sm space-x-4 py-2 md:py-0">
          <a href="https://www.facebook.com/profile.php?id=61574228546658" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 text-lg">
            <FaFacebook />
          </a>
          <a href="#" className="hover:text-blue-400 text-lg">
            <FaTwitter />
          </a>
          <a href="https://www.instagram.com/pokemonservices.ca/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-600 text-lg">
            <FaInstagram />
          </a>
          <a href="https://www.linkedin.com/company/pokemon-services/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="hover:text-blue-800 text-lg">
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* Navbar */}
      <nav className="flex bg-white justify-between items-center px-6 py-4 bg-amber-100">
        <h1 className="text-xl md:text-2xl font-bold flex items-center text-black">
          <img src="/ggg1.png" alt="Logo" className="w-12 h-12 md:w-14 md:h-14 mr-2 rounded-full" />
          GO GREEN GNOMES
        </h1>

        <button className="md:hidden text-2xl text-black" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul className={`absolute md:static top-full left-0 w-full md:w-auto bg-white md:bg-transparent flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 font-medium text-black md:text-blue-500 transition-all duration-300 ease-in-out transform ${menuOpen ? "block shadow-md p-4" : "hidden md:flex"} z-50`}>
        <li className="relative group cursor-pointer hover:text-blue-700">
  <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
</li>

<li className="relative group cursor-pointer hover:text-blue-700">
  <Link to="/about" onClick={() => setMenuOpen(false)}>About us</Link>
</li>

<li className="cursor-pointer hover:text-blue-700">
  <Link to="/service/service1" onClick={() => setMenuOpen(false)}>Services</Link>
</li>

<li className="relative group cursor-pointer hover:text-blue-700" onClick={() => setMenuOpen(false)}>
  <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact us</Link>
</li>

<li className="relative group cursor-pointer hover:text-blue-700" onClick={() => setMenuOpen(false)}>
  <Link to="/blogs" onClick={() => setMenuOpen(false)}>Blogs</Link>
</li>

        </ul>

        {/* Logged In Info + Buttons */}
        <div className="hidden md:flex items-center">
          {isLoggedIn && (
            <span className="text-black font-semibold mr-4">Welcome, {username}</span>
          )}
          {isLoggedIn ? (
            <>
              <Link
  to="/Profile"
  className="bg-gradient-to-r from-green-400 to-green-500 text-white font-bold py-2 px-6 rounded-full shadow-lg mr-2"
>
  Profile
</Link>
              <button onClick={handleLogout} className="bg-gradient-to-r from-red-400 to-red-500 text-white font-bold py-2 px-4 rounded-full shadow-lg">
                Logout
              </button>
            </>
          ) : (
            <Link to="/signup/register" className="bg-gradient-to-r from-green-400 to-green-500 hover:from-sky-500 hover:to-blue-600 text-black font-bold py-2 px-6 rounded-full shadow-lg">
              Register/Login
            </Link>
          )}
        </div>
      </nav>

      {/* Mobile Login/Register Buttons */}
      {menuOpen && (
        <div className="md:hidden text-center mt-4 pb-4">
          {isLoggedIn && <p className="text-black mb-2">Welcome, {username}</p>}
          {isLoggedIn ? (
            <>
              <Link to="/dashboard" className="bg-green-500 text-white font-bold py-2 px-6 rounded-full shadow-lg mx-2">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="bg-red-500 text-white font-bold py-2 px-4 rounded-full shadow-lg mx-2 mt-2">
                Logout
              </button>
            </>
          ) : (
            <Link to="/signup/register" className="bg-green-400 hover:bg-green-500 text-black font-bold py-2 px-6 rounded-full shadow-lg">
              Register/Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
}

export default Header;
