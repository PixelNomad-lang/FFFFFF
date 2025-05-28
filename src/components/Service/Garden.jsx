import React, { useState } from 'react';
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaLeaf,
  FaMoneyBillWave,
  FaSeedling,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { MdCleaningServices } from 'react-icons/md';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Garden() {
  const navigate = useNavigate();
  const [showBooking, setShowBooking] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [imageFile, setImageFile] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState('single');
  const [frequency, setFrequency] = useState('');
  const [serviceLocation, setServiceLocation] = useState('');
  const [amount, setAmount] = useState(serviceType === 'monthly' ? 300 : 150);
  const [paymentId, setPaymentId] = useState('');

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
    formData.append('serviceType', serviceType);
    formData.append('frequency', serviceType === 'monthly' ? frequency : 'single');
    formData.append('amount', amount);
    formData.append('serviceLocation', serviceLocation);
    formData.append('price', amount); // Assuming price is same as amount in this case
    formData.append('paymentId', paymentId);

    try {
      const response = await axios.post(
        import.meta.env.VITE_API_BOOKINGS_URL,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (response.data.success) {
        setBookingSuccess(true);
      }
    } catch (error) {
      console.error('Booking error:', error.response?.data || error.message);
    }
  };

  const getPrice = () => serviceType === 'monthly' ? 300 : 150;

  // Update amount when service type changes
  React.useEffect(() => {
    setAmount(serviceType === 'monthly' ? 300 : 150);
  }, [serviceType]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 flex items-center justify-center">
            <MdCleaningServices className="mr-3 text-green-600" />
            Professional Garden Maintenance
          </h1>
        </div>

        {/* Service Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8 hover:shadow-2xl transition-all duration-300">
          <img
            src="/img4.jpg"
            alt="Garden Cleaning"
            className="w-full h-64 object-cover"
          />
          <div className="p-6">
            <div className="flex items-center mb-4">
              <div className="bg-green-100 p-2 rounded-full mr-3">
                <FaLeaf className="text-green-600 text-xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Complete Garden Care Services</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Professional garden maintenance including trimming, pruning, mowing, and blowing to keep your outdoor space pristine and healthy.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center">
                <FaCheckCircle className="text-green-500 mr-2" />
                <span className="text-gray-700">Precision Trimming</span>
              </div>
              <div className="flex items-center">
                <FaCheckCircle className="text-green-500 mr-2" />
                <span className="text-gray-700">Expert Pruning</span>
              </div>
              <div className="flex items-center">
                <FaCheckCircle className="text-green-500 mr-2" />
                <span className="text-gray-700">Lawn Mowing</span>
              </div>
              <div className="flex items-center">
                <FaCheckCircle className="text-green-500 mr-2" />
                <span className="text-gray-700">Leaf Blowing</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Starting at</p>
                <p className="text-3xl font-bold text-green-600">
                  {serviceType === 'monthly' ? '$300/month+' : '$150/visit+'}
                </p>
                <p className="text-xs text-gray-500 mt-1">*Price depends on scope of work</p>
              </div>
              <button
                onClick={handleBookNow}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-medium transition transform hover:scale-105 shadow-lg"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>

        {/* Booking Component */}
        {showBooking && (
          <div className={`bg-white rounded-2xl shadow-xl overflow-hidden mb-8 ${bookingSuccess ? 'border-2 border-green-500' : ''}`}>
            {!bookingSuccess ? (
              <>
                <div className="border-b border-gray-200">
                  <nav className="flex -mb-px">
                    {['details', 'schedule', 'payment'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === tab ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                      >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="p-6">
                  {/* Details Tab */}
                  {activeTab === 'details' && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        <FaSeedling className="mr-2" />
                        Service Details
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
                          <div className="grid grid-cols-2 gap-4">
                            <button
                              type="button"
                              onClick={() => setServiceType('single')}
                              className={`p-4 border rounded-lg ${serviceType === 'single' ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}
                            >
                              <h4 className="font-semibold">Single Visit</h4>
                              <p className="text-sm text-gray-600">$150+ per visit</p>
                            </button>
                            <button
                              type="button"
                              onClick={() => setServiceType('monthly')}
                              className={`p-4 border rounded-lg ${serviceType === 'monthly' ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}
                            >
                              <h4 className="font-semibold">Monthly Service</h4>
                              <p className="text-sm text-gray-600">$300+ per month</p>
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-green-50 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Core Services</h4>
                            <ul className="text-gray-600 space-y-1">
                              <li><FaCheckCircle className="text-green-500 inline mr-2" />Hedge & Bush Trimming</li>
                              <li><FaCheckCircle className="text-green-500 inline mr-2" />Tree & Shrub Pruning</li>
                              <li><FaCheckCircle className="text-green-500 inline mr-2" />Lawn Mowing & Edging</li>
                            </ul>
                          </div>
                          <div className="bg-green-50 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Additional Services</h4>
                            <ul className="text-gray-600 space-y-1">
                              <li><FaCheckCircle className="text-green-500 inline mr-2" />Leaf & Debris Blowing</li>
                              <li><FaCheckCircle className="text-green-500 inline mr-2" />Weed Removal</li>
                              <li><FaCheckCircle className="text-green-500 inline mr-2" />Garden Waste Removal</li>
                            </ul>
                          </div>
                        </div>
                        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                          <h4 className="font-semibold text-yellow-800 mb-2">Terms & Conditions</h4>
                          <p className="text-sm text-yellow-700">
                            * Final pricing depends on the scope of work and garden size. Our team will assess your property and provide a final quote before service begins.
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <button
                          onClick={() => setActiveTab('schedule')}
                          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-medium transition"
                        >
                          Next: Schedule
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Schedule Tab */}
                  {activeTab === 'schedule' && (
                    <form onSubmit={handleBookingSubmit} className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        <FaCalendarAlt className="mr-2" />
                        Booking Information
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Service Location</label>
                          <input
                            type="text"
                            value={serviceLocation}
                            onChange={(e) => setServiceLocation(e.target.value)}
                            placeholder="Enter your address"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Select Date</label>
                          <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            required
                          />
                        </div>
                        {serviceType === 'monthly' && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Frequency</label>
                            <select
                              value={frequency}
                              onChange={(e) => setFrequency(e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                              required={serviceType === 'monthly'}
                            >
                              <option value="">Select frequency</option>
                              <option value="weekly">Weekly</option>
                              <option value="bi-weekly">Bi-weekly</option>
                              <option value="monthly">Monthly</option>
                            </select>
                          </div>
                        )}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Garden Size</label>
                          <input
                            type="text"
                            value={selectedSize}
                            onChange={(e) => setSelectedSize(e.target.value)}
                            placeholder="e.g., Small (under 500 sq ft), Medium (500-1000 sq ft), Large (1000+ sq ft)"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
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
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Upload Garden Photos</label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImageFile(e.target.files[0])}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            required
                          />
                          <p className="text-xs text-gray-500 mt-1">Help us understand your garden's needs</p>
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
                          type="button"
                          onClick={() => setActiveTab('payment')}
                          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-medium transition"
                        >
                          Next: Payment
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Payment Tab */}
                  {activeTab === 'payment' && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        <FaMoneyBillWave className="mr-2" />
                        Payment Information
                      </h3>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="flex items-center mb-2">
                          <FaMapMarkerAlt className="text-gray-500 mr-2" />
                          <span>{serviceLocation}</span>
                        </div>
                        <p className="flex justify-between mb-2">
                          <span className="text-gray-600">Service:</span>
                          <span>{serviceType === 'monthly' ? 'Monthly Garden Maintenance' : 'Single Garden Service'}</span>
                        </p>
                        <p className="flex justify-between mb-2">
                          <span className="text-gray-600">Date:</span>
                          <span>{selectedDate || 'Not selected'}</span>
                        </p>
                        {serviceType === 'monthly' && (
                          <p className="flex justify-between mb-2">
                            <span className="text-gray-600">Frequency:</span>
                            <span>{frequency}</span>
                          </p>
                        )}
                        <p className="flex justify-between mb-2">
                          <span className="text-gray-600">Garden Size:</span>
                          <span>{selectedSize}</span>
                        </p>
                        <div className="border-t border-gray-300 my-3"></div>
                        <p className="flex justify-between text-lg font-bold">
                          <span>Estimated Total:</span>
                          <span className="text-green-600">${amount}+</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                          *Final price will be confirmed after property assessment
                        </p>
                      </div>
                      <div className="border-t pt-6">
                        <PayPalScriptProvider
                          options={{
                            "client-id": import.meta.env.VITE_PAYPAL_CLIENT_ID,
                            "currency": "USD"
                          }}
                        >
                          <PayPalButtons
                            style={{ layout: "vertical" }}
                            createOrder={async () => {
                              try {
                                const response = await axios.post(
                                  import.meta.env.VITE_API_PAYPAL_ORDER_URL,
                                  {
                                    amount: amount,
                                    serviceType: serviceType
                                  }
                                );
                                return response.data.orderID;
                              } catch (error) {
                                console.error('Order creation failed:', error);
                                throw error;
                              }
                            }}
                            onApprove={async (data, actions) => {
                              try {
                                const response = await axios.post(
                                  `${import.meta.env.VITE_API_PAYMENTS_URL}/capture`,
                                  { orderID: data.orderID }
                                );
                                setPaymentId(data.orderID);
                                await handleBookingSubmit({ preventDefault: () => { } }); // Submit the form
                                setBookingSuccess(true);
                              } catch (error) {
                                console.error('Payment capture failed:', error);
                              }
                            }}
                          />
                        </PayPalScriptProvider>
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
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="p-8 text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                  <FaCheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Service Request Confirmed!</h3>
                <p className="text-gray-600 mb-6">
                  Your {serviceType === 'monthly' ? 'monthly garden maintenance' : 'garden service'} is scheduled for {selectedDate}.
                  Our team will contact you shortly to confirm details and final pricing.
                </p>
                <button
                  onClick={() => {
                    setShowBooking(false);
                    setSelectedDate('');
                    setActiveTab('details');
                    // Reset all form fields
                    setSelectedSize('');
                    setEmail('');
                    setImageFile(null);
                    setServiceType('single');
                    setFrequency('');
                    setServiceLocation('');
                    setPaymentId('');
                  }}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-medium transition"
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

export default Garden;