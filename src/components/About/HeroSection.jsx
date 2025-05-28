import { motion } from 'framer-motion';
import { CheckCircle, Calendar, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <img 
          src="./h4545.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 to-gray-900/30"></div>
      </div>

      <section className="relative z-10 py-24 px-4 min-h-screen flex flex-col justify-center">
        <div className="max-w-7xl mx-auto">
          {/* First Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row items-center gap-12 mb-28"
          >
            <div className="lg:w-1/2 space-y-6 text-white">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-full backdrop-blur-sm"
              >
                <Calendar className="w-5 h-5" />
                <span className="font-semibold">FLEXIBLE CLEANING SOLUTIONS</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Personalized Cleaning Services <span className="text-green-400">Tailored</span> to Your Schedule
              </h1>

              <p className="text-lg text-gray-200">
                We offer flexible scheduling to fit your busy life. Whether it's home, office, or commercial cleaning, 
                our professional team ensures spotless results when it works best for you.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
  onClick={() => navigate('/service/service1')}
  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
>
  Book Your Cleaning Today
</button>

                <button className="border-2 border-white/30 hover:border-white/60 text-white px-8 py-4 rounded-xl font-medium text-lg transition-all backdrop-blur-sm">
                  Learn More ...
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-8">
                {['Eco-Friendly', 'Fully Insured', '5-Star Rated'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-gray-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 relative">
              <motion.img 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                src="./img4.jpg" 
                alt="Cleaning Team" 
                className="w-full rounded-2xl shadow-2xl border-4 border-white/10"
              />
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: 'spring' }}
                className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Calendar className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Flexible</p>
                    <p className="text-sm text-gray-500">Scheduling</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Second Section */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row-reverse items-center gap-12 mt-32"
          >
            <div className="lg:w-1/2 space-y-6 text-white">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-full backdrop-blur-sm"
              >
                <ShieldCheck className="w-5 h-5" />
                <span className="font-semibold">TRUSTED CLEANING EXPERTS</span>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Experienced and <span className="text-blue-400">Reliable</span> Cleaners You Can Count On
              </h2>

              <p className="text-lg text-gray-200">
                Our skilled team uses eco-friendly products and industry-best techniques to leave your spaces 
                sparkling clean. Customer satisfaction is our top priority!
              </p>

              <div className="pt-4">
              <button
  onClick={() => navigate('/blogs')}
  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
>
  Our  Blogs
</button>

              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-8">
                {['Same-Day Service', 'Background Checked', '100% Satisfaction'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-400" />
                    <span className="text-gray-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 grid grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <img 
                  src="./FAQ2.jpeg" 
                  alt="Home Cleaning" 
                  className="w-full h-64 object-cover rounded-2xl shadow-xl border-4 border-white/10 group-hover:border-green-400/50 transition-all"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                  <h3 className="text-white font-bold text-lg">Home Cleaning</h3>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="relative group mt-8"
              >
                <img 
                  src="./p1.jpg" 
                  alt="Office Cleaning" 
                  className="w-full h-64 object-cover rounded-2xl shadow-xl border-4 border-white/10 group-hover:border-blue-400/50 transition-all"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                  <h3 className="text-white font-bold text-lg">Office Cleaning</h3>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;