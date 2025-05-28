import { FaIndustry, FaHandshake, FaGlobe, FaCogs } from 'react-icons/fa';

const partners = [
  { name: 'Manufacturing', icon: <FaIndustry />, color: 'bg-blue-100 text-blue-600' },
  { name: 'Collaborations', icon: <FaHandshake />, color: 'bg-green-100 text-green-600' },
  { name: 'Global Partners', icon: <FaGlobe />, color: 'bg-purple-100 text-purple-600' },
  { name: 'Technology', icon: <FaCogs />, color: 'bg-yellow-100 text-yellow-600' },

];

export default function PartnerSection() {
  return (
    <div className="py-12">
      <h3 className="text-orange-500 text-sm font-bold text-center">OUR PARTNERS</h3>
      <h2 className="text-3xl font-semibold text-center mt-2">Explore Our Partner Network</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
        {partners.map((partner, index) => (
          <div key={index} className={`p-6 rounded-xl shadow-md ${partner.color}`}>
            <div className="flex items-center space-x-4">
              <span className="text-3xl">{partner.icon}</span>
              <span className="text-xl font-semibold">{partner.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
