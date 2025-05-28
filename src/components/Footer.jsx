import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase"; // adjust the path if needed



function Footer() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();


 const handleSubscribe = async (e) => {
  e.preventDefault();
  if (!email) {
    return setMessage("Please enter a valid email.");
  }

  try {
    await addDoc(collection(db, "subscribers"), {
      email,
      subscribedAt: serverTimestamp()
    });
    setMessage("Thanks for subscribing!");
    setEmail('');
  } catch (err) {
    console.error(err);
    setMessage('Failed to subscribe. Try again later.');
  }
};


  return (
    <footer className="bg-gradient-to-b from-blue-500 to-green-650 text-white pt-10 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4 relative">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-r from-green-40/20 to-transparent"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-green-40/10 rounded-full blur-xl"></div>

        {/* Services Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <img src="/ggg1.png" alt="PureSh Logo" className="w-16 h-16 rounded-full" />
            <h3 className="text-xl text-green-800 font-bold">GO GREEN GNOMES</h3>
            
          </div>
          <p className="text-white text-sm leading-relaxed">
            Transforming spaces since 2015 with eco-friendly solutions for home and garden.
          </p>
          <div className="flex gap-4">
            {['🌎', '🍃', '🏆'].map((icon, i) => (
              <span key={i} className="p-2 bg-green-800/30 rounded-lg text-xl">{icon}</span>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <button
          onClick={() => navigate('/service/service1')}
          className="text-lg font-semibold mb-4 border-l-4 border-green-400 pl-3">Our Services</button>
          <ul className="space-y-2">
            {['Deep Cleaning', 'Garden Makeover', 'Pipe Maintenance', 'Window Care', 'Eco Disinfection'].map((service) => (
              <li key={service}>
                <a href="#" className="flex items-center gap-2 hover:text-green-300 transition-colors">
                  <span className="text-green-400">→</span>
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <button
          onClick={() => navigate('/contact')} className="text-lg font-semibold mb-4 border-l-4 border-green-400 pl-3">Contact Us</button>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <svg className="w-5 h-5 text-green-400 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <span>49 Wenderly Dr<br/>Toronto, Canada</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              <span>+1 (437) 955-5710</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-lg font-semibold mb-4 border-l-4 border-green-400 pl-3">Get Home Clean Tips</h4>
          <form className="space-y-4" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Get home-cleaning tips via email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-green-800/30 border border-yellow-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-100 to-green-500  py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
            >
              Subscribe
            </button>
            {message && (
              <p className="text-sm text-green-300 mt-2">{message}</p>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 pt-8 border-t border-yellow-800 flex flex-col lg:flex-row justify-between items-center gap-4 text-green-400">
        <div className="flex gap-6">
          <a href="#" className="hover:text-green-300">Privacy Policy</a>
          <a href="#" className="hover:text-green-300">Terms of Service</a>
        </div>
        <p className="text-center lg:text-right">
          © 2024 GO GREEN GNOMES.INC<br/>
          Nurturing Nature's Beauty
        </p>
      </div>
    </footer>
  );
}

export default Footer;
