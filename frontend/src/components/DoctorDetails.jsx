"use client";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
// Assuming you have these icons from lucide-react
import { MapPin, Clock, GraduationCap, Star, Calendar, IndianRupee, X } from 'lucide-react';

// --- DUMMY DATA ---
// A more detailed doctor object to populate the new design
const defaultDoctor = {
    name: 'Dr. Anjali Sharma',
    specialization: 'Cardiologist, MD',
    profilePicture: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop',
    experience: 15,
    city: 'Bhopal',
    hospital: 'AIIMS Hospital, Bhopal',
    bio: 'Dr. Sharma is a leading cardiologist in Bhopal with over 15 years of experience in treating complex heart conditions. She is known for her patient-centric approach and commitment to cardiovascular wellness.',
    timings: 'Mon - Sat, 10:00 AM - 6:00 PM',
    fee: 800,
    rating: 4,
    availableSlots: ['4:00 PM', '4:20 PM', '4:40 PM', '5:00 PM', '5:20 PM'],
};

export default function DoctorDetailsPage() {
    // In a real app, you might pass a slimmed-down object and fetch full details here.
    // For this example, we'll use the location state and merge with defaults.
    const { state: doctorFromState } = useLocation();
    const doctor = doctorFromState ? { ...defaultDoctor, ...doctorFromState } : defaultDoctor;
    
    const navigate = useNavigate();
    
    const [selectedTime, setSelectedTime] = useState(null);
    const [token, setToken] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (!doctor) {
        // Redirect or show a more robust "not found" page
        return (
            <div className="min-h-screen flex items-center justify-center text-slate-600">
                <p>No doctor details found. Please go back and select a doctor.</p>
            </div>
        );
    }
    
    const handleConfirmBooking = () => {
        if (!selectedTime) {
            toast.error("Please select a time slot first.");
            return;
        }
        
        const randomToken = Math.floor(100000 + Math.random() * 900000);
        setToken(randomToken);
        setIsModalOpen(true);
        toast.success("Your appointment is confirmed!");

        // Optionally, navigate away after a few seconds
        setTimeout(() => {
            // navigate("/appointments");
        }, 5000);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white shadow-xl rounded-2xl border border-gray-200 overflow-hidden">
                    {/* --- Profile Header --- */}
                    <div className="p-6 md:p-8 bg-blue-50/50 border-b border-gray-200">
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <img 
                                src={doctor.profilePicture} 
                                alt={`Dr. ${doctor.name}`}
                                className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-md"
                            />
                            <div>
                                <h1 className="text-3xl font-bold text-slate-800">{doctor.name}</h1>
                                <p className="text-blue-600 font-semibold text-lg">{doctor.specialization}</p>
                                <div className="mt-2 flex items-center gap-2 text-yellow-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={20} fill={i < doctor.rating ? 'currentColor' : 'none'} strokeWidth={1} />
                                    ))}
                                    <span className="text-slate-600 font-medium ml-1">({doctor.rating}.0)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 md:p-8 grid md:grid-cols-3 gap-8">
                        {/* --- Left Column: Doctor Info --- */}
                        <div className="md:col-span-2">
                            <h2 className="text-xl font-bold text-slate-700 mb-4">About Dr. {doctor.name.split(' ').pop()}</h2>
                            <p className="text-slate-600 mb-6">{doctor.bio}</p>
                            
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="flex items-start gap-3">
                                    <GraduationCap className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-slate-700">Experience</h3>
                                        <p className="text-slate-600">{doctor.experience} years</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-slate-700">Clinic Location</h3>
                                        <p className="text-slate-600">{doctor.hospital}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Clock className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-slate-700">Timings</h3>
                                        <p className="text-slate-600">{doctor.timings}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <IndianRupee className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-slate-700">Consultation Fee</h3>
                                        <p className="text-slate-600">₹{doctor.fee}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* --- Right Column: Booking Panel --- */}
                        <div className="md:col-span-1 bg-gray-50 rounded-xl p-6 border">
                            <h3 className="text-lg font-bold text-slate-800 mb-4">Book an Appointment</h3>
                            <div className="flex items-center gap-2 text-slate-600 mb-4">
                                <Calendar size={16} />
                                <span className="font-semibold">Today, 25th Sept</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                {doctor.availableSlots.map(time => (
                                    <button 
                                        key={time}
                                        onClick={() => setSelectedTime(time)}
                                        className={`p-2 border rounded-lg text-sm font-medium transition ${
                                            selectedTime === time 
                                            ? 'bg-blue-600 text-white border-blue-600' 
                                            : 'bg-white hover:border-blue-500'
                                        }`}
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={handleConfirmBooking}
                                disabled={!selectedTime}
                                className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                            >
                                Confirm Booking
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- Confirmation Modal --- */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center relative">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                            <X size={24} />
                        </button>
                        <div className="mx-auto w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800">Appointment Confirmed!</h2>
                        <p className="text-slate-600 mt-2">
                            Your appointment with <strong>{doctor.name}</strong> is booked for <strong>{selectedTime}</strong>.
                        </p>
                        <div className="mt-6 bg-blue-50 text-blue-800 p-4 rounded-lg">
                            <p className="font-semibold">Your Token Number is:</p>
                            <h3 className="text-4xl font-bold tracking-widest mt-2">{token}</h3>
                        </div>
                        <p className="text-sm text-slate-500 mt-4">Please arrive 15 minutes early. A confirmation has been sent to your email.</p>
                    </div>
                </div>
            )}
        </div>
    );
}