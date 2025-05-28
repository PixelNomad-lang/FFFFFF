import React from 'react';
import { useNavigate } from 'react-router-dom';
import ServiceCard from './ServiceCard';

const Services = [
   { title: "Garden Maintenance", icon: "/h5.jpg", description: "Trimming , Pruning, Mowing, & Blowing", keyword: "garden" },
  { title: "House/Office Cleaning", icon: "/h1.jpg", description: "Disinfection & Sanitization, Deep Surface Cleaning  & Organization", keyword: "house" },
  { title: "Seasonal Cleaning", icon: "/h22.jpg", description: "Spring, Summer, Fall&Winter Cleaning", keyword: "house" },

  { title: "Specialized Carpentry ", icon: "/h22.jpg", description: "   Cabinet  Making, Custom WoodWorking, Or Finish Carpentry", keyword: "office" },
  { title: "Painting", icon: "/h33.jpg", description: "Commercial & Residential Painting ", keyword: "furniture" },

  { title: "Free Construction Estimate", icon: "/h4545.jpg", description: "Drive-way, Backyard, Shed's & Drywall", keyword: "construction" },
 
  { title: "Pressure Wash", icon: "/h6.avif", description: "Window, Stone, Backyard, Patio, & Pathways Cleaning", keyword: "glass" },

  { title: "Garden & Backyard Design", icon: "/h8.jpeg", description: "Pavers, Patio stones, Deck, & Planting", keyword: "planting" },
  
  { title: "Lawn Repair", icon: "/h9.jpeg", description: "Power Rake, Aeration, & Top Soiling", keyword: "lawn" },

  { title: "Weed Control", icon: "/h101.jpeg", description: "Plants Bed, Lawn Weed Control, & Fertilizing ", keyword: "weeding" },
  { title: "Snow Removal", icon: "/h101.jpeg", description: "Plowing, Sidewalk, & Snow off a roof", keyword: "pruning" },
  { title: "Eavestrough ", icon: "/h12.jpeg", description: "Installation & cleaning", keyword: "top" },
];

function Server() {
  const navigate = useNavigate();

  const handleCardClick = (keyword) => {
    navigate(`/Service/Service1?service=${keyword}`);
  };

  return (
    <div className="min-h-screen bg-green-200 flex flex-col items-center py-12 px-4">
      <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-gray-800 text-center">
        We Offer Different Services to Clean Your Area
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl">
        {Services.map((service, index) => (
          <div key={index} onClick={() => handleCardClick(service.keyword)} className="cursor-pointer">
            <ServiceCard {...service} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Server;
