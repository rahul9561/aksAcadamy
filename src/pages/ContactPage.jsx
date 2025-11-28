import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-[#1a1a1a] text-white">

      {/* Hero Section */}
      <section className="relative py-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-3xl"></div>

        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to transform your career? Let’s discuss how we can help you achieve success.
          </p>
        </div>
      </section>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* Left Sidebar */}
        <div className="space-y-10">

          {/* Visit Office */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-blue-500/40 transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-600/20 rounded-xl">
                <MapPin className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold">Visit Our Office</h3>
            </div>

            <p className="text-gray-300 leading-relaxed">
              Kendriya Vidyalaya Number 3 Rd, Gadeswar,<br />
              Bhubaneswar, Odisha 751017 <br />
              <span className="text-blue-400 font-medium">India</span>
            </p>
          </div>

          {/* Call Us */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-green-500/40 transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-green-600/20 rounded-xl">
                <Phone className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-bold">Call Us</h3>
            </div>

            <p className="text-2xl font-bold text-green-400">+91 95836 32323</p>
            <p className="text-gray-400">Mon–Sat: 9AM–8PM</p>
          </div>

          {/* Email */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-purple-500/40 transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-purple-600/20 rounded-xl">
                <Mail className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold">Email Us</h3>
            </div>

            <a
              href="mailto:info@aksglobaltech.com"
              className="text-purple-400 hover:underline text-lg"
            >
              info@aksglobaltech.com
            </a>
          </div>

          {/* Office Hours */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-cyan-600/20 rounded-xl">
                <Clock className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold">Office Hours</h3>
            </div>

            <ul className="space-y-2 text-gray-300">
              <li><strong>Mon–Fri:</strong> 9AM–8PM</li>
              <li><strong>Saturday:</strong> 10AM–6PM</li>
              <li><strong className="text-red-400">Sunday: Closed</strong></li>
            </ul>
          </div>

        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Send Us a Message
            </h2>

            <form className="space-y-7">

              {/* Full Name + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-sm mb-2 text-gray-300">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl placeholder-gray-500 focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-gray-300">Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl placeholder-gray-500 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              {/* Dropdown */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">Interested Training Program</label>
                <select
                  className="w-full px-6 py-4 bg-white border border-white/20 rounded-xl text-black focus:border-blue-500 outline-none"
                >
                  <option value="">Select your training program</option>
                  <option>Full Stack Python Development</option>
                  <option>Digital Marketing</option>
                  <option>Web Development</option>
                  <option>Mobile App Development</option>
                  <option>UI/UX Development</option>
                  <option>Data Science</option>
                  <option>Generative AI & Machine Learning</option>
                  <option>Blockchain Development</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">Message</label>
                <textarea
                  rows={6}
                  placeholder="Tell us about your goals or query..."
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl placeholder-gray-500 focus:border-blue-500 outline-none resize-none"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full py-5 bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl font-bold text-lg hover:scale-[1.02] transition"
              >
                Send Message
              </button>

            </form>
          </div>
        </div>
      </div>

      {/* Google Maps */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          Find Us
        </h2>

        <div className="rounded-3xl overflow-hidden border border-white/10 shadow-xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7112.456390139814!2d85.830661!3d20.327282!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470ded94daab564b%3A0x6262708aea47ede6!2sAKS%20Globaltech!5e1!3m2!1sen!2sin!4v1763533584351!5m2!1sen!2sin"
            width="100%"
            height="450"
            loading="lazy"
            allowFullScreen
            title="AKS Globaltech Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
