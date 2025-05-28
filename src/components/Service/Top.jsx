import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaMoneyBillWave,
} from 'react-icons/fa';
import { GiGroundSprout, GiSpade } from 'react-icons/gi';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import axios from 'axios';

function Top() {
  const navigate = useNavigate();
  const [showBooking, setShowBooking] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [uploadedImages, setUploadedImages] = useState([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [email, setEmail] = useState('');

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imagesArray = files.map(file => URL.createObjectURL(file));
    setUploadedImages(prev => [...prev, ...imagesArray]);
  };

  const handleBookNow = () => {
    navigate('/contact');
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('date', selectedDate);
    formData.append('size', selectedSize);
    formData.append('email', email);
    formData.append('imageFile', imageFile);

    try {
      const response = await axios.post(import.meta.env.VITE_API_URLS, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        console.log('Booking submitted successfully:', response.data);
        setBookingSuccess(true);
      } else {
        console.log('Booking submission failed:', response.data.message);
      }
    } catch (error) {
      console.error('Error while submitting booking:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 flex items-center justify-center">
            <GiGroundSprout className="mr-3 text-amber-600" />
            Top Soiling Service
          </h1>
        </div>

        {/* Service Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8 hover:shadow-2xl transition-all duration-300">
          <img
            src="https://images.unsplash.com/photo-1614583321365-b5073a95b72e?auto=format&fit=crop&w=1470&q=80"
            alt="Top Soiling"
            className="w-full h-64 object-cover"
          />
          <div className="p-6">
            <div className="flex items-center mb-4">
              <div className="bg-amber-100 p-2 rounded-full mr-3">
                <GiGroundSprout className="text-amber-600 text-xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Professional Soil Enhancement</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Improve your lawn or garden with our premium topsoil delivery and application service. Perfect for leveling ground, enhancing soil quality, and boosting plant health.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center">
                <FaCheckCircle className="text-amber-500 mr-2" />
                <span className="text-gray-700">Premium Topsoil</span>
              </div>
              <div className="flex items-center">
                <FaCheckCircle className="text-amber-500 mr-2" />
                <span className="text-gray-700">Precision Leveling</span>
              </div>
              <div className="flex items-center">
                <FaCheckCircle className="text-amber-500 mr-2" />
                <span className="text-gray-700">Nutrient Blending</span>
              </div>
              <div className="flex items-center">
                <FaCheckCircle className="text-amber-500 mr-2" />
                <span className="text-gray-700">Compost Mixing</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Starting at</p>
                <p className="text-3xl font-bold text-amber-600">$59.99</p>
              </div>
              <button
                onClick={handleBookNow}
                className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full font-medium transition transform hover:scale-105 shadow-lg"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>

        {/* Booking Component */}
        {showBooking && (
          <div className={`bg-white rounded-2xl shadow-xl overflow-hidden mb-8 transition-all duration-500 ${bookingSuccess ? 'border-2 border-amber-500' : ''}`}>
            {!bookingSuccess ? (
              <>
                {/* Tabs */}
                <div className="border-b border-gray-200">
                  <nav className="flex -mb-px">
                    {['details', 'schedule', 'payment'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === tab ? 'border-amber-500 text-amber-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                      >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="p-6">
                  {/* Details */}
                  {activeTab === 'details' && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        <GiSpade className="mr-2" />
                        What's Included
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-amber-50 p-4 rounded-lg">
                          <h4 className="font-semibold mb-2">Standard Service</h4>
                          <ul className="text-gray-600 space-y-1">
                            <li><FaCheckCircle className="text-amber-500 inline mr-2" />1 Cubic Yard Topsoil Delivery</li>
                            <li><FaCheckCircle className="text-amber-500 inline mr-2" />Basic Spreading</li>
                            <li><FaCheckCircle className="text-amber-500 inline mr-2" />Light Leveling</li>
                          </ul>
                        </div>
                        <div className="bg-amber-50 p-4 rounded-lg">
                          <h4 className="font-semibold mb-2">Premium Options</h4>
                          <ul className="text-gray-600 space-y-1">
                            <li><FaCheckCircle className="text-amber-500 inline mr-2" />Organic Compost Blend</li>
                            <li><FaCheckCircle className="text-amber-500 inline mr-2" />Precision Grade Leveling</li>
                            <li><FaCheckCircle className="text-amber-500 inline mr-2" />Starter Fertilizer</li>
                          </ul>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <button
                          onClick={() => setActiveTab('schedule')}
                          className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full font-medium transition"
                        >
                          Next: Schedule
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Schedule */}
                  {activeTab === 'schedule' && (
                    <form onSubmit={handleBookingSubmit} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        <FaCalendarAlt className="mr-2" />
                        Booking Information
                      </h3>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Select Date</label>
                          <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Area Size</label>
                          <input
                            type="text"
                            value={selectedSize}
                            onChange={(e) => setSelectedSize(e.target.value)}
                            placeholder="e.g., Small (under 500 sq ft), Medium (500-1000 sq ft)"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image of Area</label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImageFile(e.target.files[0])}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                            required
                          />
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <button
                          type="button"
                          onClick={() => setActiveTab('details')}
                          className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-full font-medium transition"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full font-medium transition"
                        >
                          Submit
                        </button>
                      </div>
                      <div className="flex justify-end pt-4">
                        <button
                          type="button"
                          onClick={() => setActiveTab('payment')}
                          className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full font-medium transition"
                        >
                          Next: Payment
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Payment */}
                  {activeTab === 'payment' && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        <FaMoneyBillWave className="mr-2" />
                        Payment Info
                      </h3>
                      <div className="bg-amber-50 p-4 rounded-lg">
                        <p className="flex justify-between mb-2"><span className="text-gray-600">Service:</span> <span>Top Soiling</span></p>
                        <p className="flex justify-between mb-2"><span className="text-gray-600">Date:</span> <span>{selectedDate || 'Not selected'}</span></p>
                        <p className="flex justify-between mb-2"><span className="text-gray-600">Duration:</span> <span>2 hours</span></p>
                        <div className="border-t border-gray-300 my-3"></div>
                        <p className="flex justify-between text-lg font-bold"><span>Total:</span> <span className="text-amber-600">$59.99</span></p>
                      </div>
                      <div className="flex justify-between">
                        <button
                          type="button"
                          onClick={() => setActiveTab('schedule')}
                          className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-full font-medium transition"
                        >
                          Back
                        </button>
                      </div>
                      <div className="border-t pt-6">
                        <PayPalScriptProvider options={{ "client-id": import.meta.env.VITE_PAYPAL_CLIENT_ID }}>
                          <PayPalButtons
                            style={{ layout: "vertical" }}
                            createOrder={(data, actions) => {
                              return actions.order.create({
                                purchase_units: [{
                                  amount: {
                                    value: "60",
                                  },
                                }],
                              });
                            }}
                            onApprove={(data, actions) => {
                              return actions.order.capture().then((details) => {
                                console.log('Payment successful:', details);
                                setBookingSuccess(true);
                              });
                            }}
                          />
                        </PayPalScriptProvider>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="p-8 text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-amber-100 mb-4">
                  <FaCheckCircle className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Booking Confirmed!</h3>
                <p className="text-gray-600 mb-6">
                  Your top soiling service is scheduled for {selectedDate}. We'll enhance your soil quality!
                </p>
                <button
                  onClick={() => {
                    setShowBooking(false);
                    setSelectedDate('');
                    setActiveTab('details');
                  }}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full font-medium transition"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Top;