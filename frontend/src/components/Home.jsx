import React from 'react';
import { Search, MapPin, ShieldCheck, CalendarCheck, HeartPulse, Video } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 text-slate-800">
      
      {/* === 1. Revamped Hero Section === */}
      <section 
        className="relative w-full h-[90vh] min-h-[700px] bg-cover bg-center" 
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1576091160550-2173dba9996a?q=80&w=2070&auto=format&fit=crop')` }}
      >
        {/* Lighter, more professional gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent"></div>
        
        <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-4">
            Find and Book Your Doctor with Ease
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-8">
            Access a network of trusted specialists in Bhopal. Your health journey, simplified.
          </p>
          
          {/* Essential Search Bar */}
          <div className="w-full max-w-2xl mx-auto bg-white p-4 rounded-xl shadow-lg flex flex-col sm:flex-row items-center gap-2">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by specialty, condition, or doctor..."
                className="w-full pl-12 pr-4 py-3 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* === 2. Upgraded Features Section === */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">A Better Way to Find Care</h2>
          <p className="text-slate-600 mb-12 max-w-2xl mx-auto">
            We provide the tools you need to connect with healthcare professionals confidently and conveniently.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {/* Feature Card 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="bg-blue-100 text-blue-600 rounded-full h-12 w-12 flex items-center justify-center mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Verified Doctors</h3>
              <p className="text-slate-600">Every doctor on our platform is thoroughly vetted for their credentials and experience, so you can choose with confidence.</p>
            </div>
            {/* Feature Card 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="bg-blue-100 text-blue-600 rounded-full h-12 w-12 flex items-center justify-center mb-4">
                <CalendarCheck size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Instant Booking</h3>
              <p className="text-slate-600">See real-time availability and book your appointment online in just a few clicks, 24/7, without any phone calls.</p>
            </div>
            {/* Feature Card 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="bg-blue-100 text-blue-600 rounded-full h-12 w-12 flex items-center justify-center mb-4">
                <HeartPulse size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Trusted Reviews</h3>
              <p className="text-slate-600">Read genuine feedback from real patients to help you make an informed decision and find the right doctor for you.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* === 3. NEW "How It Works" Section === */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-50/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Your Journey to Health in 3 Simple Steps</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-blue-200 mb-2">01</div>
              <h3 className="text-xl font-semibold mb-2">Search</h3>
              <p className="text-slate-600">Find the right specialist based on your needs, location, and our verified reviews.</p>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-blue-200 mb-2">02</div>
              <h3 className="text-xl font-semibold mb-2">Book</h3>
              <p className="text-slate-600">Choose a convenient time slot from the doctor's live calendar and book instantly.</p>
            </div>
            {/* Step 3 */}
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-blue-200 mb-2">03</div>
              <h3 className="text-xl font-semibold mb-2">Consult</h3>
              <p className="text-slate-600">Visit the doctor for your appointment or have a virtual consultation from home.</p>
            </div>
          </div>
        </div>
      </section>

      {/* === 4. Enhanced Trust & CTA Section === */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold mb-4">Join Thousands of Patients in Bhopal</h2>
              <p className="text-slate-600 mb-6">
                Take control of your healthcare journey with a platform built on trust, speed, and simplicity. Get started today.
              </p>
              <a href="#search" className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                Find a Doctor Now
              </a>
            </div>
            {/* Trust Metrics */}
            <div className="flex justify-around">
              <div className="text-center">
                <p className="text-4xl font-bold text-blue-600">10k+</p>
                <p className="text-slate-600">Happy Patients</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-blue-600">500+</p>
                <p className="text-slate-600">Verified Doctors</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;