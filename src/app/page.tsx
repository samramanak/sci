"use client";
import React from "react";
import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-600 via-teal-500 to-green-400 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-5 bg-blue-800 bg-opacity-80 shadow-lg">
        <h1 className="text-3xl font-bold text-lime-300 animate-pulse">
          Science & Innovation
        </h1>
        <div className="space-x-6 text-lg">
          <a href="#home" className="hover:text-lime-200">Home</a>
          <a href="#about" className="hover:text-lime-200">About</a>
          <a href="#contact" className="hover:text-lime-200">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <section id="home" className="text-center py-20">
        <h2 className="text-5xl font-extrabold mb-6 text-lime-200 animate-bounce">
          Exploring Science & Innovation
        </h2>
        <p className="text-xl mb-6">Discover the power of creativity and technology.</p>
        <div className="flex justify-center">
          <Image
            src="/sn.jpg"
            alt="Science Innovation"
            width={500}
            height={350}
            className="rounded-2xl shadow-2xl border-4 border-white"
          />
        </div>
        <h3 className="mt-8 text-4xl font-bold animate-pulse">
          Created by <span className="text-yellow-300">Samra Manak</span>
        </h3>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-10 bg-blue-900 bg-opacity-80">
        <h2 className="text-4xl font-bold text-center text-lime-300 mb-10">About</h2>
        <p className="text-lg text-center max-w-3xl mx-auto leading-relaxed">
          Science and innovation are the driving forces behind modern development.
          This project celebrates new discoveries and the people who dare to imagine the impossible.
          <br /><br />
          <span className="text-yellow-200 font-semibold">
            I’m Samra Manak — a passionate learner who believes that creativity and knowledge can change the world!
          </span>
        </p>
        <div className="flex justify-center mt-10">
          <Image
            src="/in.jpg"
            alt="Innovation"
            width={450}
            height={300}
            className="rounded-xl border-4 border-lime-200 shadow-xl"
          />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-10 bg-green-700 bg-opacity-70 text-center">
        <h2 className="text-4xl font-bold text-yellow-300 mb-8">Contact Me</h2>
        <p className="text-xl mb-4">Let’s connect and create something amazing together!</p>
        <p className="text-lg">📧 Email: <span className="text-lime-200">samramanak52@gmail.com</span></p>
        <p className="text-lg mb-6">📞 Phone: <span className="text-lime-200">03104157135</span></p>
        <h3 className="text-3xl font-bold mt-8 animate-pulse">
          — <span className="text-yellow-300">Samra Manak</span> —
        </h3>
      </section>

      <footer className="text-center py-5 bg-blue-950">
        <p>© 2025 Science & Innovation | Designed by Samra Manak</p>
      </footer>
    </main>
  );
}
