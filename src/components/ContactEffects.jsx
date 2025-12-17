"use client";

import { useEffect, useState } from "react";
import { Meteors } from "@/components/ui/meteors";
import { Spotlight } from "@/components/ui/spotlight-new";

export default function ContactEffects() {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: ""
  });

  useEffect(() => setMounted(true), []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Captured:", formData);
    alert("Thanks for Sending Message!");
  };

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black antialiased flex flex-col items-center justify-center py-20">
      
      {/* 1. Enhanced Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <Spotlight />
        <Meteors number={30} />
        {/* Radial gradient for center glow */}
        <div className="absolute inset-0 bg-dot-white/[0.1] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
      </div>

      <div className="relative z-10 w-full max-w-2xl px-6">
        {/* 2. Header Section with Gradient Text */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
            Get in Touch
          </h1>
          <p className="text-neutral-400 mt-4 max-w-lg mx-auto text-sm md:text-base">
            Have a question about our music courses? Drop us a message and our team will get back to you within 24 hours.
          </p>
        </div>

        {/* 3. Glassmorphism Form Container */}
        <form 
          onSubmit={handleSubmit} 
          className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.1] p-8 md:p-12 rounded-3xl shadow-2xl transition-all duration-300 hover:border-indigo-500/30"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-indigo-400 ml-1">First Name</label>
              <input
                type="text"
                name="firstName"
                placeholder="John"
                onChange={handleChange}
                required
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-indigo-400 ml-1">Last Name</label>
              <input
                type="text"
                name="lastName"
                placeholder="Doe"
                onChange={handleChange}
                required
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
              />
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <label className="text-xs uppercase tracking-widest font-bold text-indigo-400 ml-1">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="hello@example.com"
              onChange={handleChange}
              required
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            />
          </div>

          <div className="mt-6 space-y-2">
            <label className="text-xs uppercase tracking-widest font-bold text-indigo-400 ml-1">Your Message</label>
            <textarea
              name="message"
              rows="4"
              placeholder="Tell us what's on your mind..."
              onChange={handleChange}
              required
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none"
            ></textarea>
          </div>

          {/* 4. Animated Submit Button */}
          <button
            type="submit"
            className="mt-10 w-full relative group overflow-hidden bg-white text-black font-bold py-4 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Send Message
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            </span>
            {/* Hover Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-200 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
        </form>

        {/* 5. Footer subtle text */}
        <p className="text-center text-neutral-500 text-xs mt-8">
          Securely encrypted. We never share your data.
        </p>
      </div>
    </div>
  );
}