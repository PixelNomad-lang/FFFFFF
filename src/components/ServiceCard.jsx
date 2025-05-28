import React from "react";

function ServiceCard({ title, icon, description }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md transition-all duration-300 hover:bg-yellow-300 hover:scale-110 hover:shadow-lg">
      <img src={icon} alt={title} className="w-16 h-16 mx-auto mb-4 rounded-full object-cover" />
      <h3 className="text-lg font-semibold text-gray-800 text-center">{title}</h3>
      <p className="text-gray-600 text-center mt-2">{description}</p>
    </div>
  );
}

export default ServiceCard;
