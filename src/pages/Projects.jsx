import React from "react";
import { Flame, Clock, Users, Star, ArrowRight, Sparkles, Zap } from "lucide-react";

const trendingProjects = [
  {
    id: 1,
    title: "Blinkit Clone – 10-Min Delivery",
    category: "Full Stack • E-Commerce",
    tech: "Next.js, Node.js, Redis, Stripe",
    duration: "6 Weeks",
    difficulty: "Advanced",
    students: "2.8k+",
    rating: 4.9,
    badge: "NEW",
    popular: true,
    desc: "Hyper-fast grocery delivery app with live tracking, dark mode & payment gateway.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Decentralized Voting DApp",
    category: "Blockchain • Web3",
    tech: "Solidity, Hardhat, Ethers.js, Wagmi",
    duration: "5 Weeks",
    difficulty: "Advanced",
    students: "2.1k+",
    rating: 4.8,
    badge: "HOT",
    popular: true,
    desc: "Secure, transparent voting on Ethereum with Metamask & real-time results.",
    img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "AI Customer Support Agent",
    category: "AI • LLM",
    tech: "LangChain, OpenAI, FastAPI, Pinecone",
    duration: "4 Weeks",
    difficulty: "Intermediate",
    students: "3.9k+",
    rating: 5.0,
    badge: "NEW",
    popular: true,
    desc: "Autonomous AI agent that resolves 90% of support tickets instantly.",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "FinTech Loan CRM Dashboard",
    category: "FinTech • Analytics",
    tech: "React, Django, PostgreSQL, Recharts",
    duration: "7 Weeks",
    difficulty: "Advanced",
    students: "1.7k+",
    rating: 4.7,
    badge: null,
    popular: false,
    desc: "Enterprise-grade loan management with KYC, EMI calculator & analytics.",
    img: "https://images.unsplash.com/photo-1554224322-6f4d10f13a69?w=800&h=600&fit=crop",
  },
  {
    id: 5,
    title: "Real-Time WhatsApp Clone",
    category: "Full Stack • Realtime",
    tech: "Next.js 14, Socket.io, Prisma, Tailwind",
    duration: "4 Weeks",
    difficulty: "Intermediate",
    students: "5.2k+",
    rating: 4.9,
    badge: "MOST POPULAR",
    popular: true,
    desc: "Full-featured chat with typing indicators, voice notes & end-to-end encryption.",
    img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d4?w=800&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Enterprise ERP System",
    category: "SaaS • Enterprise",
    tech: "React, Laravel, Microservices, Docker",
    duration: "10 Weeks",
    difficulty: "Expert",
    students: "1.2k+",
    rating: 4.9,
    badge: null,
    popular: false,
    desc: "Complete business suite: CRM, HR, Inventory, Accounting & Reports.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  },
];

export default function TrendingProjects() {
  return (
    <section className="py-20 px-6 bg-black overflow-hidden relative">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Hero Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-6 py-3 rounded-full border border-cyan-500/30 mb-6">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-400 font-bold text-sm tracking-wider">LIVE PROJECTS • 2025 BATCH</span>
            <Sparkles className="w-5 h-5 text-purple-400" />
          </div>

          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Build Projects That Get You{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Hired in 2025
            </span>
          </h2>

          <p className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
            Join 15,000+ students building real-world, client-grade applications used by startups & MNCs.
            <br className="hidden md:block" />
            <span className="text-cyan-400 font-semibold">100% Placement Success Rate</span> with these projects.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {trendingProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-gradient-to-br from-gray-900/80 to-black border border-gray-800 rounded-2xl overflow-hidden backdrop-blur-xl hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              {/* Badge */}
              {project.badge && (
                <div className="absolute top-4 left-4 z-20">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-black tracking-wider ${
                    project.badge === "NEW" 
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white" 
                      : project.badge === "MOST POPULAR"
                      ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white animate-pulse"
                      : "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  }`}>
                    {project.badge}
                  </span>
                </div>
              )}

              {/* Popular Glow */}
              {project.popular && (
                <div className="absolute inset-0 border-2 border-cyan-500/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              )}

              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-5">
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-cyan-400 font-semibold mt-2 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    {project.tech}
                  </p>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                  {project.desc}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-5 text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-cyan-400" />
                      <span className="text-gray-300">{project.duration}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-purple-400" />
                      <span className="text-gray-300">{project.students}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-400 font-bold">
                    <Star className="w-5 h-5 fill-current" />
                    {project.rating}
                  </div>
                </div>

                {/* CTA Button */}
                <button className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-purple-500/40 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 group">
                  <span>Start This Project Now</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Final CTA */}
        <div className="text-center mt-20">
          <div className="inline-block bg-gradient-to-r from-cyan-500/10 to-purple-500/10 p-1 rounded-2xl">
            <button className="px-10 py-5 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-black text-xl rounded-2xl hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-500 flex items-center gap-4 mx-auto">
              <Sparkles className="w-7 h-7" />
              Get Free 1:1 Project Guidance Call
              <ArrowRight className="w-7 h-7" />
            </button>
          </div>
          <p className="text-gray-500 mt-6 text-sm">
            Limited slots • Booked by 500+ students this week
          </p>
        </div>
      </div>
    </section>
  );
}