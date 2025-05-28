import { useState, useEffect } from "react";

const mobileImages = [
  "/FAQ.jpeg",
 
];

function MobileHero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % mobileImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  return (
    <div className="relative h-screen w-full">
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full">
        {mobileImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${image})` }}
          ></div>
        ))}
      </div>

      {/* Overlay for Readability */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Content Section */}
      <div className="w-full md:w-2/4 p-10 text-center md:text-left absolute left-5 md:left-10 top-1/4 z-10 text-gray-100 md:text-black">
        <h4 className="text-green-400 uppercase text-sm font-bold">
          We Are Puresh
        </h4>
        <h1 className="text-4xl md:text-5xl font-bold mt-2 leading-tight">
          Professional Cleaning <br /> Service for Your Home
        </h1>
        <p className="text-lg mt-4">
          Transform your home with our expert cleaning and gardening services.
        </p>
        <button className="mt-6 bg-green-400 text-black px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-green-500 transition">
          Take Our Service →
        </button>
      </div>
    </div>
  );
}

export default MobileHero;
