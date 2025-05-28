import { useState, useEffect } from "react";
import Hero from "./components/Hero";
import MobileHero from "./components/MobileHero";
import Header from "./components/Header";

import FAQAccordion from "./components/FAQAccordion";
import ContactSection from "./components/ContactUs";
import ContactForm from "./components/ContactFOrm";
import Footer from "./components/Footer";
import  Service  from "./components/Service";
import  Server  from  "./components/Server";
import  Register  from "./components/Login/Register";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AboutUs from "./components/About/AboutUs.jsx";

import  Service1  from "./components/Service/Service1";
import  Blogging  from "./components/About/Blogging";
import ContactForms from "./components/ContactForms";
import Profile from "./components/Profile";
import ResetPassword from "./components/Login/Signup/Reset_Password";
import  RegisterPage  from "./components/Login/RegisterPage";



function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
 <Router>
      <Routes>
        {/* Agar Register Page Open Hai To Sirf Wahi Dikhao */}
       <Route path="/signup/register" element={<Register />} /> 
       <Route path="/signup/register" element={<RegisterPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/Service/Service1" element={<Service1 />} />
<Route path="/blogs" element={<Blogging />} />
        <Route path="/Profile" element={<Profile />} />
        <Route  path="/contact" element={<ContactForms />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        
        {/* Baaki Pages */}
        <Route
          path="/"
          element={
            <>
              <Header />
              {isMobile ? <MobileHero /> : <Hero />}
              <Service />
              
              <Server />
              <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <FAQAccordion />
              </div>
              <div>
                <ContactSection />
              </div>
              <div>
                <ContactForm />
              </div>
              <Footer />
            </>
          }
        />
      </Routes>
    </Router>
    </>
  );
}

export default App;
