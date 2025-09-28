import React from 'react'

function Footer() {
  return (
    <section className="py-16 px-6 md:px-12 bg-[#00c9a7] text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Your Health, Our Priority</h2>
        <p className="max-w-2xl mx-auto mb-6">
          Whether it’s an emergency or a routine check-up, our platform ensures you reach the right doctor without any delay.
        </p>
        <button className="bg-white text-[#00c9a7] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
          Book Appointment
        </button>
      </section>
  )
}

export default Footer