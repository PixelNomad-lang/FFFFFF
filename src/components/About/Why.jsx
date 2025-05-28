import React from 'react';
import { useNavigate } from 'react-router-dom';


function Why() {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden">
      <section
        className="py-20 px-4 min-h-screen flex items-center justify-center relative"
        style={{
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url(/cleaning-background.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-white opacity-80 z-0"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-100 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-100 rounded-full opacity-20 blur-xl"></div>
        
        <div className="container mx-auto text-center relative z-10">
          <div className="inline-block mb-6">
            <span className="text-green-500 font-semibold text-sm uppercase tracking-widest px-4 py-2 bg-green-50 rounded-full">
              Why Choose Us
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-800">
            Experience the <span className="text-green-500">Difference</span> <br/>With Our Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: (
                  <svg className="w-12 h-12 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                ),
                title: 'Expert Cleaning Staff',
                description: 'Our professional team delivers consistent, high-quality cleaning tailored to your needs.',
              },
              {
                icon: (
                  <svg className="w-12 h-12 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'Flexible Scheduling',
                description: 'We work around your schedule with daily, weekly, or monthly options available.',
              },
              {
                icon: (
                  <svg className="w-12 h-12 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: 'Eco-Friendly Products',
                description: 'Safe, sustainable cleaning solutions that protect your family and the environment.',
              },
              {
                icon: (
                  <svg className="w-12 h-12 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'Affordable Rates',
                description: 'Premium service at competitive prices with no hidden fees or surprises.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex justify-center mb-6">
                  <div className="bg-green-50 p-4 rounded-full">
                    {item.icon}
                  </div>
                </div>
                <h4 className="font-bold text-xl mb-4 text-gray-800">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          
          {/* CTA Button */}
          <div className="mt-16">
          <button
  onClick={() => navigate('/service/service1')}
  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
>
  Book Your Cleaning Today
</button>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Why;