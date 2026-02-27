// pages/index.jsx
"use client";

import React from "react";





export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center h-screen bg-gradient-to-b from-indigo-500 to-purple-500 text-white p-5">
        <h1 className="text-5xl font-bold mb-4">Hi, I’m Yashvi</h1>
        <p className="text-xl mb-6">I build modern websites using React, Next.js & PostgreSQL.</p>
        <div className="flex gap-4">
          <a href="#projects" className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-lg hover:bg-gray-200 transition">
            View Projects
          </a>
          <a href="#contact" className="px-6 py-3 border-2 border-white rounded-lg hover:bg-white hover:text-indigo-600 transition">
            Contact Me
          </a>
        </div>
      </section>


      


      

     
    </main>
  );
}