import React from 'react';
import Header from './Header';
import ContactForm from './ContactFOrm';
import Footer from './Footer';

function ContactForms() {
  return (
    <div className="min-h-screen flex flex-col bg-green-100">
      <Header />
      
      <main className="flex-grow flex items-center justify-center p-8">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8 md:p-10">
          <h2 className="text-3xl font-semibold text-purple-800 mb-6 relative pb-2">
            Get in Touch
            <span className="absolute bottom-0 left-0 w-14 h-1 bg-orange-500 rounded-full"></span>
          </h2>
          
          <p className="text-gray-600 mb-8 leading-relaxed">
            Have questions or want to discuss a project? Fill out the form below 
            and we'll get back to you as soon as possible.
          </p>
          
          <ContactForm />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default ContactForms;