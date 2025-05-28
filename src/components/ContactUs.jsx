import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Mail, PhoneCall } from "lucide-react";

const customIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const ContactSection = () => {
  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 bg-white rounded-lg shadow-lg grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Left: Map Section */}
      <div className="w-full h-64 md:h-96">
        <MapContainer center={[43.708313, -79.445800]} zoom={15} className="w-full h-full rounded-lg">
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={[43.708313, -79.445800]} icon={customIcon}>
            <Popup>49 Wenderly Dr, Toronto, ON M6B 2P1</Popup>
          </Marker>
        </MapContainer>
      </div>

      {/* Right: Contact Info */}
      <div className="flex flex-col justify-center space-y-4 text-center md:text-left">
        <h2 className="text-2xl font-bold">Get in Touch</h2>
        <p className="text-gray-600">
          We’d love to hear from you! Whether you have a question, feedback, or just want to say hello, feel free to reach out. Our team is always ready to assist you. Fill out the form below or contact us directly — we’ll get back to you as soon as possible. Let's start a conversation!
        </p>
        <p className="text-gray-800 font-semibold">
          49 Wenderly Dr, Toronto, ON M6B 2P1
        </p>
        <div className="flex items-center justify-center md:justify-start space-x-3 text-red-500 font-medium">
          <PhoneCall size={20} />
          <span>+1 (437) 955-5710</span>
        </div>
        <div className="flex items-center justify-center md:justify-start space-x-3 text-red-500 font-medium">
          <Mail size={20} />
          <span>himanshu@gggnomes.com</span>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
