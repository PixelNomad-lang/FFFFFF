import React, { useState, useRef } from "react";
import Header from "../Header";
import Footer from "../Footer";
import Office from "./Office";
import House from "./House";
import Furniture from "./Furniture";
import Top from "./Top";
import Pruning from "./Pruning";
import Weeding from "./Weeding";
import Lawn from "./Lawn";
import Planting from "./Planting";
import Glass from "./Glass";
import Garden from "./Garden";
import Construction from "./Construction";

function Service1() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  // Create refs for each section
  const houseRef = useRef(null);
  const officeRef = useRef(null);
  const furnitureRef = useRef(null);
  const constructionRef = useRef(null);
  const gardenRef = useRef(null);
  const glassRef = useRef(null);
  const lawnRef = useRef(null);
  const weedingRef = useRef(null);
  const plantingRef = useRef(null);
  const pruningRef = useRef(null);
  const topRef = useRef(null);

  // Mapping of search terms to section refs
  const serviceMap = {
    house: { ref: houseRef, category: "indoor" },
    home: { ref: houseRef, category: "indoor" },
    office: { ref: officeRef, category: "indoor" },
    furniture: { ref: furnitureRef, category: "indoor" },
    construction: { ref: constructionRef, category: "outdoor" },
    garden: { ref: gardenRef, category: "outdoor" },
    yard: { ref: gardenRef, category: "outdoor" },
    glass: { ref: glassRef, category: "indoor" },
    window: { ref: glassRef, category: "indoor" },
    lawn: { ref: lawnRef, category: "outdoor" },
    grass: { ref: lawnRef, category: "outdoor" },
    weeding: { ref: weedingRef, category: "outdoor" },
    weeds: { ref: weedingRef, category: "outdoor" },
    planting: { ref: plantingRef, category: "outdoor" },
    plants: { ref: plantingRef, category: "outdoor" },
    pruning: { ref: pruningRef, category: "outdoor" },
    trim: { ref: pruningRef, category: "outdoor" },
    top: { ref: topRef, category: "special" },
  };

  // Handle search and scroll to the section
  const handleSearch = (e) => {
    e.preventDefault();
    const normalizedSearch = searchTerm.toLowerCase().trim();

    // Find which service matches the search term
    for (const [keyword, data] of Object.entries(serviceMap)) {
      if (normalizedSearch.includes(keyword)) {
        data.ref.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Highlight the active filter
        setActiveFilter(data.category);
        return;
      }
    }

    // If no match found
    alert(`No matching service found for "${searchTerm}". Try "house cleaning", "garden care", etc.`);
  };

  // Handle filter and scroll to the category section
  const handleFilter = (category) => {
    setActiveFilter(category);

    // Scroll to the appropriate section based on the category
    if (category === "indoor") {
      houseRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (category === "outdoor") {
      gardenRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (category === "special") {
      topRef.current.scrollIntoView({ behavior: "smooth" });
    } else {
      // 'all' filter - scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div>
      <Header />

      {/* Enhanced Hero Section */}
      <section className="bg-gradient-to-r from-green-50 to-green-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            {/* Left Column - Title */}
            <div className="mb-10 lg:mb-0">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-green-900 leading-tight mb-4">
                Go GREEN GNOMES
              </h1>
              <p className="text-lg text-green-800 mb-6">
                Gotta clean 'em all! Our Green-friendly team is ready to make your space sparkle.
              </p>

              {/* Quick Filter Buttons */}
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  onClick={() => handleFilter("all")}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${activeFilter === "all" ? "bg-green-600 text-white" : "bg-white text-green-700 border border-green-300"}`}
                >
                  All Services
                </button>
                <button
                  onClick={() => handleFilter("indoor")}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${activeFilter === "indoor" ? "bg-green-600 text-white" : "bg-white text-green-700 border border-green-300"}`}
                >
                  Indoor Cleaning
                </button>
                <button
                  onClick={() => handleFilter("outdoor")}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${activeFilter === "outdoor" ? "bg-green-600 text-white" : "bg-white text-green-700 border border-green-300"}`}
                >
                  Outdoor Care
                </button>
                <button
                  onClick={() => handleFilter("special")}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${activeFilter === "special" ? "bg-green-600 text-white" : "bg-white text-green-700 border border-green-300"}`}
                >
                  Special Services
                </button>
              </div>
            </div>

            {/* Right Column - Search */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h2 className="text-xl font-semibold text-green-900 mb-4">Find Your Service</h2>
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="What needs cleaning? (e.g. furniture, lawn, garden...)"
                    className="w-full p-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-green-900 placeholder-green-400"
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-3 text-green-600 hover:text-green-800 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </div>
              </form>

              <div className="mt-4">
                <p className="text-sm text-green-600">Popular searches:</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['House', 'Office', 'Garden', 'Lawn', 'Furniture'].map((term) => (
                    <button
                      key={term}
                      onClick={() => {
                        setSearchTerm(term);
                        setTimeout(() => document.querySelector("form").requestSubmit(), 0);
                      }}
                      className="text-xs bg-green-100 hover:bg-green-200 text-green-800 px-3 py-1 rounded-full transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
  <div ref={gardenRef}><Garden /></div>          {/* Garden Maintenance */}
  <div ref={houseRef}><House /></div>            {/* House/Office Cleaning & Seasonal */}
  <div ref={officeRef}><Office /></div>          {/* Specialized Carpentry */}
  <div ref={furnitureRef}><Furniture /></div>    {/* Painting */}
  <div ref={constructionRef}><Construction /></div> {/* Free Construction Estimate */}
  <div ref={glassRef}><Glass /></div>            {/* Pressure Wash */}
  <div ref={lawnRef}><Lawn /></div>              {/* Additional garden/backyard */}
  <div ref={weedingRef}><Weeding /></div>
  <div ref={plantingRef}><Planting /></div>
  <div ref={pruningRef}><Pruning /></div>
  <div ref={topRef}><Top /></div>
</div>


      <Footer />
    </div>
  );
}

export default Service1;
