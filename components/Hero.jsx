"use client";

import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 pt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div className="order-2 lg:order-1 animate-fadeIn">
            <div className="relative">
              {/* Circular frame */}
              <div className="w-full max-w-lg mx-auto aspect-square rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1575608124002-704faadb4aa0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwzfHxtaW5kZnVsbmVzc3xlbnwwfHx8Ymx1ZXwxNzcwMzAxMjM5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Peaceful mindfulness and healing"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left space-y-8 animate-fadeIn">
            <h1 className="text-5xl lg:text-7xl font-light text-gray-900 leading-tight">
              Find Peace,
              <br />
              <span className="font-normal">Heal, & Thrive</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-xl">
              Anxiety, Trauma, & Burnout Therapy for Adults in Santa Monica, CA
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-teal-600 text-white hover:bg-teal-700 transition-all duration-300 text-lg group"
              >
                Schedule Consultation
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
