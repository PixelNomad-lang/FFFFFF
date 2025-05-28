import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const images = [
  "/FAQ.jpg", //1  is  okk
  "/FAQ.jpg",
  "/FAQ.jpg",
  "/FAQ3.webp",
  "/FAQ4.jpg",
  "/FAQ6.jpg",
  "/FAQ.jpg",
  "/pexels-vaan-photos-12087398 (1).jpg"
];

function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate(); 
  const [displayText, setDisplayText] = useState("");
  const fullText = "Services  Provider for Reidential Properties";
  const words = fullText.split(" ");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

   const handleContactUs = () => {
    window.location.href = '/service';
  };

  useEffect(() => {
    const typeSpeed = 200; // प्रत्येक शब्द के लिए गति (ms में)
    const pauseBetweenCycles = 2000; // पूरा टेक्स्ट दिखाने के बाद रुकने का समय

    const timer = setInterval(() => {
      if (!isDeleting) {
        // शब्दों को जोड़ना//Professional Services  Provider for Reidential Properties
        if (currentWordIndex < words.length) {
          setDisplayText(prev => prev + (prev ? " " : "") + words[currentWordIndex]);
          setCurrentWordIndex(prev => prev + 1);
        } else {
          // सभी शब्द दिखाने के बाद थोड़ा रुकें
          setTimeout(() => setIsDeleting(true), pauseBetweenCycles);
        }
      } else {
        // शब्दों को हटाना
        if (displayText.length > 0) {
          setDisplayText(prev => {
            const lastSpaceIndex = prev.lastIndexOf(" ");
            return lastSpaceIndex >= 0 ? prev.substring(0, lastSpaceIndex) : "";
          });
        } else {
          // सभी शब्द हटाने के बाद फिर से शुरू करें
          setIsDeleting(false);
          setCurrentWordIndex(0);
        }
      }
    }, typeSpeed);

    return () => clearInterval(timer);
  }, [currentWordIndex, isDeleting, words, displayText]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-screen w-full">
      {/* Mobile Background Image (Fixed to FAQ1.jpeg) */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center md:hidden"
        style={{ backgroundImage: `url(./FAQ.jpeg)` }}
      ></div>

      {/* Overlay for Readability on Mobile */}
      <div className="absolute inset-0 bg-black bg-opacity-40 md:hidden"></div>

      {/* Content Section */}
      <section className="h-screen bg-green-300 flex items-center justify-center relative overflow-hidden">
  {/* Animated Circles */}
  <div className="absolute w-40 h-40 rounded-full bg-blue-500 opacity-20 animate-spin-slow" style={{
    top: '20%',
    left: '10%',
    animationDuration: '15s'
  }}></div>
  
  <div className="absolute w-64 h-64 rounded-full bg-red-500 opacity-20 animate-spin-slow" style={{
    bottom: '15%',
    right: '10%',
    animationDuration: '20s',
    animationDirection: 'reverse'
  }}></div>
  
  {/* Animated Rectangles */}
  <div className="absolute w-32 h-48 bg-yellow-500 opacity-20 animate-spin-slow" style={{
    top: '30%',
    right: '20%',
    animationDuration: '12s'
  }}></div>
  
  <div className="absolute w-48 h-32 bg-purple-500 opacity-20 animate-spin-slow" style={{
    bottom: '25%',
    left: '15%',
    animationDuration: '18s',
    animationDirection: 'reverse'
  }}></div>
        <div className="w-full flex flex-col md:flex-row items-center relative">
          {/* Left Side - Text */}
          <div className="w-full  md:w-2/4 p-10 text-center md:text-left absolute left-5 md:left-10 top-1/4 z-10 text-gray-100 md:text-black">
            <h4 className="text-green-800 uppercase text-sm  font-bold">We Are GGGNOMES</h4>
            <h1 className="text-4xl md:text-5xl font-bold mt-2 leading-tight font-bold flex items-center text-black">
              Professional  <br />  {displayText || "\u00A0"} 
            </h1>
            <p className="text-lg mt-4  ">
              Transform your home with our expert cleaning and gardening services.
            </p>
            <button 
  className="mt-6 bg-green-400 text-black px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-green-500 transition"
  onClick={() => navigate("/service/service1")}
>
  Take Our Service →
</button>

          </div>

          {/* Right Side - Auto-Sliding Images (Only for Large Screens) */}
          <div className="hidden md:block w-full md:w-4/4 relative h-screen">
            <img 
              src={images[currentImageIndex]} 
              alt="Cleaning Service" 
              className="absolute inset-0 w-full h-full object-cover clip-curve transition-opacity duration-1000 ease-in-out"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;