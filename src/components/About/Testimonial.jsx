import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialSection = () => {
  const testimonials = [
    {
      name: 'Emily Roberts',
      role: 'Homeowner',
      rating: 5,
      text: 'I couldn’t be happier with the cleaning service! They left my home spotless and smelling fresh. The team was professional, punctual, and very friendly.',
      image: '/path/to/emily.jpg'
    },
    {
      name: 'Daniel Smith',
      role: 'Office Manager',
      rating: 5,
      text: 'Our office has never looked better! Their attention to detail and commitment to cleanliness is outstanding. Highly recommend their services to any business.',
      image: '/path/to/daniel.jpg'
    },
    {
      name: 'Sophia Turner',
      role: 'Restaurant Owner',
      rating: 5,
      text: 'Absolutely amazing service! They did a deep clean of our restaurant and every corner was sparkling. Very professional team and efficient work.',
      image: '/path/to/sophia.jpg'
    }
  ];

  const [index, setIndex] = useState(0);

  const nextTestimonial = () => {
    setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000); // Change every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-4 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-green-500 opacity-5"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 text-sm font-semibold text-green-600 bg-green-100 rounded-full mb-4">
            CLIENT TESTIMONIALS
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted by Thousands of Happy Customers
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear what our clients say about our exceptional cleaning services
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8">
          <button 
            onClick={prevTestimonial}
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-md text-green-600 hover:bg-green-50 transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-10 max-w-4xl mx-auto transition-all duration-500 hover:shadow-xl">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <img
                    src={testimonials[index].image}
                    alt={testimonials[index].name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-green-100 shadow-md"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                <div className="flex mb-4">
                  {[...Array(testimonials[index].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                <blockquote className="text-lg text-gray-700 mb-6">
                  "{testimonials[index].text}"
                </blockquote>

                <div>
                  <h4 className="text-xl font-bold text-gray-900">{testimonials[index].name}</h4>
                  <p className="text-green-600">{testimonials[index].role}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-3 h-3 rounded-full transition-all ${i === index ? 'bg-green-500 w-6' : 'bg-gray-300'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <button 
            onClick={nextTestimonial}
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-md text-green-600 hover:bg-green-50 transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex justify-center gap-4 mt-8 md:hidden">
          <button 
            onClick={prevTestimonial}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-md text-green-600 hover:bg-green-50 transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={nextTestimonial}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-md text-green-600 hover:bg-green-50 transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;