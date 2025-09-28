"use client";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DoctorList() {
  const navigate = useNavigate();


  // Sample doctor data
  const [doctors] = useState([
    {
      _id: 1,
      name: "Dr. Anjali Sharma",
      specialization: "Cardiologist",
      city: "Bhopal",
      experience: 12,
      contact: { phone: "9876543210", email: "anjali.sharma@example.com" },
      available: false,
    },
    {
      _id: 2,
      name: "Dr. Rajesh Gupta",
      specialization: "Neurologist",
      city: "Indore",
      experience: 15,
      contact: { phone: "8765432109", email: "rajesh.gupta@example.com" },
      available: true,
    },
    {
      _id: 3,
      name: "Dr. Priya Mehta",
      specialization: "Dermatologist",
      city: "Delhi",
      experience: 8,
      contact: { phone: "9988776655", email: "priya.mehta@example.com" },
      available: true,
    },
    {
      _id: 4,
      name: "Dr. Amit Verma",
      specialization: "Orthopedic",
      city: "Mumbai",
      experience: 10,
      contact: { phone: "9123456780", email: "amit.verma@example.com" },
      available: true,
    },{
    _id: 5,
    name: "Dr. Kavita Nair",
    specialization: "Pediatrician",
    city: "Chennai",
    experience: 14,
    contact: { phone: "9456123789", email: "kavita.nair@example.com" },
    available: true,
  },
  {
    _id: 6,
    name: "Dr. Manoj Kulkarni",
    specialization: "Psychiatrist",
    city: "Pune",
    experience: 11,
    contact: { phone: "9876123450", email: "manoj.kulkarni@example.com" },
    available: false,
  },
  {
    _id: 7,
    name: "Dr. Sneha Reddy",
    specialization: "Gynecologist",
    city: "Hyderabad",
    experience: 9,
    contact: { phone: "9834567821", email: "sneha.reddy@example.com" },
    available: true,
  },
  {
    _id: 8,
    name: "Dr. Arvind Mishra",
    specialization: "Oncologist",
    city: "Lucknow",
    experience: 18,
    contact: { phone: "9123567890", email: "arvind.mishra@example.com" },
    available: true,
  },
  {
    _id: 9,
    name: "Dr. Neha Kapoor",
    specialization: "ENT Specialist",
    city: "Jaipur",
    experience: 7,
    contact: { phone: "9786543210", email: "neha.kapoor@example.com" },
    available: false,
  },
  {
    _id: 10,
    name: "Dr. Sameer Khan",
    specialization: "General Physician",
    city: "Delhi",
    experience: 13,
    contact: { phone: "9345678901", email: "sameer.khan@example.com" },
    available: true,
  },
  {
    _id: 11,
    name: "Dr. Ritu Malhotra",
    specialization: "Endocrinologist",
    city: "Chandigarh",
    experience: 16,
    contact: { phone: "9812345678", email: "ritu.malhotra@example.com" },
    available: true,
  },
  {
    _id: 12,
    name: "Dr. Vikram Patel",
    specialization: "Nephrologist",
    city: "Ahmedabad",
    experience: 20,
    contact: { phone: "9723456789", email: "vikram.patel@example.com" },
    available: false,
  },
  {
    _id: 13,
    name: "Dr. Sunita Desai",
    specialization: "Rheumatologist",
    city: "Surat",
    experience: 12,
    contact: { phone: "9823456780", email: "sunita.desai@example.com" },
    available: true,
  },
  {
    _id: 14,
    name: "Dr. Harish Bansal",
    specialization: "Pulmonologist",
    city: "Kolkata",
    experience: 17,
    contact: { phone: "9834561234", email: "harish.bansal@example.com" },
    available: true,
  },
  {
    _id: 15,
    name: "Dr. Pooja Iyer",
    specialization: "Allergist",
    city: "Bangalore",
    experience: 6,
    contact: { phone: "9753124680", email: "pooja.iyer@example.com" },
    available: false,
  },
  {
    _id: 16,
    name: "Dr. Nitin Saxena",
    specialization: "Gastroenterologist",
    city: "Noida",
    experience: 14,
    contact: { phone: "9645123780", email: "nitin.saxena@example.com" },
    available: true,
  },
  {
    _id: 17,
    name: "Dr. Alka Bhatt",
    specialization: "Hematologist",
    city: "Varanasi",
    experience: 19,
    contact: { phone: "9874563210", email: "alka.bhatt@example.com" },
    available: true,
  },
  {
    _id: 18,
    name: "Dr. Suresh Menon",
    specialization: "Ophthalmologist",
    city: "Cochin",
    experience: 21,
    contact: { phone: "9564781230", email: "suresh.menon@example.com" },
    available: false,
  },
  {
    _id: 19,
    name: "Dr. Meera Joshi",
    specialization: "Radiologist",
    city: "Nagpur",
    experience: 10,
    contact: { phone: "9856123478", email: "meera.joshi@example.com" },
    available: true,
  },
  {
    _id: 20,
    name: "Dr. Ajay Singh",
    specialization: "Surgeon",
    city: "Kanpur",
    experience: 22,
    contact: { phone: "9456781234", email: "ajay.singh@example.com" },
    available: true,
  },
  {
    _id: 21,
    name: "Dr. Shalini Rao",
    specialization: "Urologist",
    city: "Patna",
    experience: 8,
    contact: { phone: "9873214560", email: "shalini.rao@example.com" },
    available: false,
  },
  ]);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const data = localStorage.getItem("user");
  // console.log(data)
  

  // Filter doctors by specialization + city
  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.specialization.toLowerCase().includes(search.toLowerCase()) &&
      doc.city.toLowerCase().includes(city.toLowerCase())
  );

  const handleSchedule = (doctor) => {
    navigate(`/doctor/${doctor._id}`, { state: doctor });
  };

  return (
    <>
    {(data)? (<div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Find a Doctor</h1>

      {/* Search Section */}
      <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
        <input
          type="text"
          placeholder="Search by specialization..."
          className="p-3 border rounded-lg w-full md:w-1/3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="Search by city..."
          className="p-3 border rounded-lg w-full md:w-1/3"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      {/* Doctor List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <div
              key={doc._id}
              className="bg-white p-5 shadow-lg rounded-xl border hover:shadow-xl transition"
            >
              <h2 className="text-xl font-semibold text-gray-800">{doc.name}</h2>
              <p className="text-gray-600">{doc.specialization}</p>
              <p className="text-gray-500">{doc.city}</p>
              <p className="text-sm text-gray-400">
                Experience: {doc.experience} years
              </p>
              <p className="text-sm text-gray-500">
                📞 {doc.contact.phone} | ✉️ {doc.contact.email}
              </p>
              <span
                className={`inline-block mt-3 px-3 py-1 text-sm rounded-full ${
                  doc.available
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {doc.available ? "Available" : "Not Available"}
              </span>

              {/* Schedule Button */}
              <button
                onClick={() => handleSchedule(doc)}
                className="mt-4 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition"
              >
                Schedule Meeting
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-3">
            No doctors found.
          </p>
        )}
      </div>
    </div>) : ( <div className="min-h-screen bg-gray-50 p-6">please login to see the content</div>)}
    
    </>
  );
}
