import { useState } from "react";

const faqData = [
  { question: "How will you take a short time?", answer: "We denounce with righteous indignation and dislike men demoralized..." },
  { question: "Why is the cleaning rate the lowest price?", answer: "Our pricing depends on several factors..." },
  { question: "Is your pricing table available?", answer: "Yes, we provide flexible pricing options..." },
  { question: "What is the best business structure?", answer: "Choosing the right business structure depends on your goals..." },
  { question: "Why do I need to remove toys from the pool?", answer: "Toys in the pool can obstruct cleaning equipment..." },
  { question: "Which type of business is best?", answer: "It depends on your target audience and business goals..." },
];

const videos = ["/video1.mp4", "/video2.mp4", "/video3.mp4", "/video4.mp4"];

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [currentVideo, setCurrentVideo] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleNext = () => {
    setCurrentVideo((prev) => (prev + 1) % videos.length);
  };

  const handlePrev = () => {
    setCurrentVideo((prev) => (prev - 1 + videos.length) % videos.length);
  };

  return (
    <div 
      className="bg-cover bg-center bg-no-repeat bg-fixed min-h-screen flex justify-center items-center px-4 py-12"
      style={{ backgroundImage: "url('/FAQ4.jpeg')" }}
    >
      {/* Main Container */}
      <div className="w-full max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center bg-white/40 backdrop-blur-md rounded-lg shadow-lg">
        
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-center w-full col-span-1 md:col-span-2 mb-6 text-white">
          Frequently Asked Questions
        </h2>

        {/* Left: FAQ Section */}
        <div className="w-full">
          <div className="bg-white/50 backdrop-blur-lg shadow-md rounded-lg">
            {faqData.map((faq, index) => (
              <div key={index} className="border-b last:border-b-0">
                <button
                  className={`w-full text-left p-4 text-sm md:text-lg font-semibold flex justify-between items-center break-words ${
                    openIndex === index ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"
                  }`}
                  onClick={() => toggleAccordion(index)}
                >
                  {faq.question}
                  <span className="text-lg">{openIndex === index ? "▲" : "▼"}</span>
                </button>
                {openIndex === index && (
                  <div className="p-4 text-gray-700 bg-gray-50">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Video Carousel */}
        <div className="relative w-full max-w-lg mx-auto">
          <video key={videos[currentVideo]} className="w-full rounded-lg shadow-lg" controls>
            <source src={videos[currentVideo]} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Left Arrow */}
          <button
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-3 md:p-4 rounded-full shadow-lg hover:bg-gray-600"
            onClick={handlePrev}
          >
            ◀
          </button>

          {/* Right Arrow */}
          <button
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-3 md:p-4 rounded-full shadow-lg hover:bg-gray-600"
            onClick={handleNext}
          >
            ▶
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQAccordion;
