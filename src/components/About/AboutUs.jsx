import React from 'react';
import  Header  from   "../Header";
import  Testimonial  from   "./Testimonial";
import   Blogging from   "./Blogging";
import About1 from './About1';
import Why from './Why';
import   Partner  from  "./Partner";
import  StatSection  from  "./StatSection";
import HeroSection from './HeroSection';
import Footer from '../Footer';
const AboutUs = () => {
  return (
    <div>

    <Header />

    <About1 />
    <StatSection />
    <Why />
    <Partner />
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Section 1: About Us, Title, Contact */}
  <HeroSection />

      {/* Section 2: Client Testimony & Partners */}
      <Testimonial/>

      {/* Section 3: Blog Section */}
      <Footer/>
      
    </div>
    </div>
  );
};

export default AboutUs;
