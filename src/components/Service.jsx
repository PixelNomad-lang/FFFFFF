import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // 👈 import useNavigate

const images = [
  { src: "./FAQ1.jpeg", alt: "Cleaning Service 1" },
  { src: "./FAQ2.jpeg", alt: "Cleaning Service 2" },
  { src: "./FAQ4.jpg", alt: "Cleaning Service 3" },
  { src: "./img4.jpg", alt: "Cleaning Service 2" },
];

function Service() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate(); // 👈 initialize navigate

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  const handleMoreAboutUs = () => {
    navigate('/about'); // 👈 navigate to /about
  };

  return (
    <div>
      <section className="max-w-6xl  mx-auto px-6 py-16 flex flex-col md:flex-row items-center">
        {/* Image Section */}
        <div className="relative w-full md:w-1/2 flex justify-center">
          <div className="relative w-full max-w-sm h-96">
            {/* Left Image */}
            <img
              src={images[currentImageIndex].src}
              alt={images[currentImageIndex].alt}
              className="absolute top-0 left-[-180px] w-4/5 h-3/5 object-cover rounded-2xl shadow-lg"
            />
            {/* Right Image */}
            <img
              src={images[(currentImageIndex + 1) % images.length].src}
              alt={images[(currentImageIndex + 1) % images.length].alt}
              className="absolute top-0 right-[-100px] w-4/5 h-3/5 object-cover rounded-2xl shadow-lg"
            />
            {/* Center Image */}
            <img
              src={images[(currentImageIndex + 2) % images.length].src}
              alt={images[(currentImageIndex + 2) % images.length].alt}
              className="absolute top-[180px] left-1/2 transform -translate-x-1/2 w-4/5 h-3/5 object-cover rounded-2xl shadow-lg border-4 border-white"
            />
            {/* 5+ Years Experience Popup */}
            <div className="absolute top-[150px] left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-6 py-4 rounded-xl shadow-md text-lg font-bold text-center">
              <span className="text-3xl text-blue-900">5+</span>
              <p className="text-sm text-gray-600">Years Experience</p>
            </div>
          </div>
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 mt-10 md:mt-0 md:pl-12">
          <h2 className="text-3xl font-bold text-gray-800">
           Your Trusted Landscaping & Home Solutions Partner Since 2019
          </h2>
          <p className="mt-4 text-gray-600">
           We specialize in landscaping, drainage, and home maintenance solutions tailored to tackle real problems— from persistent leaks and poor drainage to foundation concerns and weeping tile failures. Our mission is to restore and protect the beauty, safety, and functionality of your property.

          </p>
          <ul className="mt-6 space-y-2">
            <li className="flex items-center">
              <span className="text-blue-500 text-lg mr-2">🌿</span>  Landscaping & Garden Bed Construction

            </li>
            <li className="flex items-center">
              <span className="text-blue-500 text-lg mr-2">💧</span> Water Leakage Repair & Drainage Solutions
            </li>
            <li className="flex items-center">
              <span className="text-blue-500 text-lg mr-2">🧱</span> Excavation, Soil Grading & Trench Work
              </li>
            <li className="flex items-center">
              <span className="text-blue-500 text-lg mr-2">🏠 </span> General Outdoor Problem Solving & Repair
            </li>
          </ul>
          <button
            onClick={handleMoreAboutUs} // 👈 call navigate on click
            className="mt-6 px-6 py-3 bg-green-500 text-gray-500 font-bold rounded-lg shadow hover:bg-green-300 transition"
          >
            More About Us
          </button>
        </div>
      </section>
    </div>
  );
}

export default Service;
