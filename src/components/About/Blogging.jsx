import React from 'react';
import Header from '../Header';
import Footer from '../Footer';
import { CalendarDays, User, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'The Ultimate Guide to a Clean Home',
    date: 'March 15, 2025',
    author: 'CleanMaster Experts',
    excerpt: 'Discover essential tips and tricks to maintain a spotless and organized home with minimal effort.',
    image: './img5.jpeg',
    readTime: '5 min read'
  },
  {
    title: 'Eco-Friendly Cleaning Solutions',
    date: 'March 10, 2025',
    author: 'Green Clean Solutions',
    excerpt: 'Learn how to make your own eco-friendly cleaning products using natural ingredients that are safe for your family and the environment.',
    image: './FAQ5.jpeg',
    readTime: '7 min read'
  },
  {
    title: 'Why Professional Cleaning Matters',
    date: 'March 5, 2025',
    author: 'ProClean Team',
    excerpt: 'Find out how hiring professional cleaning services can save you time, reduce stress, and ensure a healthier living space for your loved ones.',
    image: './FAQ3.webp',
    readTime: '4 min read'
  }
];

const CleaningBlog = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-500 to-teal-400 py-24 px-4 text-white">
          <div className="absolute inset-0 bg-black opacity-30"></div>
          <div className="max-w-7xl mx-auto relative z-10 text-center">
            <h1 className="text-5xl font-bold mb-6">Cleaning Tips & Insights</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Discover expert advice, innovative techniques, and the latest trends in professional cleaning
            </p>
          </div>
        </div>

        {/* Blog Posts Section */}
        <section className="py-16 px-4 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogPosts.map((post, index) => (
              <article 
                key={index} 
                className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl group"
              >
                <div className="relative h-60 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <span className="inline-block px-3 py-1 bg-white text-blue-600 text-sm font-medium rounded-full">
                      {post.readTime}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <div className="flex items-center mr-4">
                      <CalendarDays className="w-4 h-4 mr-1" />
                      {post.date}
                    </div>
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {post.author}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-5">{post.excerpt}</p>
                  
                  <button className="flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors">
                    Read more
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter CTA */}
         
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CleaningBlog;