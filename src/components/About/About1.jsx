import React from 'react';
import { Link } from 'react-router-dom';


function About1() {
  return (
    <div className="relative overflow-hidden">
      {/* Background with overlay */}
      <section 
        className="py-20 px-4 min-h-screen flex items-center relative"
        style={{ 
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(/blog1.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Floating decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i}
              className="absolute rounded-full bg-white opacity-10"
              style={{
                width: `${Math.random() * 200 + 50}px`,
                height: `${Math.random() * 200 + 50}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                transform: `scale(${Math.random() + 0.5})`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto flex flex-col md:flex-row items-center relative z-10">
          {/* Sidebar with Images - Enhanced */}
          <div className="w-full md:w-1/3 grid grid-cols-2 gap-6 mb-12 md:mb-0">
            {['/FAQ.jpg', '/FAQ1.jpeg', '/FAQ2.jpeg', '/FAQ3.webp'].map((image, index) => (
              <div
                key={index}
                className={`h-48 md:h-56 bg-cover bg-center rounded-xl overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl ${index === 0 ? 'rounded-tl-[40px]' : index === 1 ? 'rounded-tr-[40px]' : index === 2 ? 'rounded-bl-[40px]' : 'rounded-br-[40px]'}`}
                style={{ 
                  backgroundImage: `url(${image})`,
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
                }}
              >
                <div className="w-full h-full bg-white-200 bg-opacity-30 hover:bg-opacity-10 transition-all duration-300"></div>
              </div>
            ))}
          </div>

          {/* Content Section - Enhanced */}
          <div className="w-full md:w-2/3 flex flex-col justify-center md:pl-16 text-white">
            <div className="inline-block bg-orange-200 bg-opacity-20 px-4 py-2 rounded-full mb-6">
              <h2 className="text-orange-400 font-bold text-sm uppercase tracking-wider">100% Satisfaction Guarantee</h2>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Find Your <span className="text-blue-300">Perfect Services</span> <br />
              <span className="text-yellow-300">With Confidence</span>
            </h1>
            
            <p className="text-gray-200 mb-8 text-lg max-w-2xl leading-relaxed">
              We help you find the perfect Cleaning Services for 1-on-1 home and department needs. 
              Our platform is completely free and private, ensuring you get the best matches without compromise.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
             
              <Link to="/contact">
  <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-8 py-4 rounded-xl hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center">
    <span>Get Started</span>
    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  </button>
</Link>

              
              
              <button className="bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 text-black px-8 py-4 rounded-xl hover:bg-opacity-20 transition-all duration-300 font-medium flex items-center justify-center group">
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 group-hover:bg-opacity-30 transition-all duration-300">
                  <svg className="w-5 h-5 text-blue-300" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <span>See how it works</span>
              </button>
            </div>
            
            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap items-center gap-6 text-gray-300">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>4.9/5 (2,500+ Reviews)</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>5,000+ Happy Customers</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About1;