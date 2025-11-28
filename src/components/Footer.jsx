import { Github, Twitter, Linkedin, Mail, Send, Sparkles } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="relative bg-black overflow-hidden border-t border-gray-900">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">

        {/* Main Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-12 mb-16">

          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative w-12 h-12 bg-gradient-to-br from-[#0ea5e9] to-[#0284c7] rounded-xl flex items-center justify-center shadow-2xl shadow-cyan-500/30">
                <span className="text-white font-black text-2xl">A</span>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-400/20 to-purple-600/20 blur-xl"></div>
              </div>
              <div>
                <h2 className="text-2xl font-black text-white">AKS GLOBALTECH</h2>
                <p className="text-xs text-cyan-400 font-semibold tracking-wider">Learn • Build • Lead</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Building the next generation of developers through real-world projects, 
              mentorship, and industry-grade training.
            </p>

            {/* Newsletter */}
            <div className="mt-8">
              <p className="text-sm font-semibold text-white mb-3">Stay Updated</p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-gray-900/50 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/40 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">No spam. Unsubscribe anytime.</p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-bold text-white mb-5 tracking-wider">Product</h3>
            <ul className="space-y-3">
              {["Features", "Roadmap", "Changelog", "Status"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm font-medium flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-5 tracking-wider">Courses</h3>
            <ul className="space-y-3">
              {["Full Stack Dev", "Data Science & AI", "UI/UX Design", "DevOps & Cloud", "Blockchain"].map((item) => (
                <li key={item}>
                  <a href="/courses" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm font-medium flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-5 tracking-wider">Company</h3>
            <ul className="space-y-3">
              {["About Us", "Careers", "Blog", "Contact", "Partners"].map((item) => (
                <li key={item}>
                  <a href={item === "Careers" ? "/careers" : "#"} className="text-gray-400 hover:text-cyan-400 transition-colors text-sm font-medium flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-pink-400 rounded-full opacity-0 group-hover:opacity-100 transition"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-10 flex flex-col lg:flex-row items-center justify-between gap-8">

          {/* Copyright */}
          <div className="text-center lg:text-left">
            <p className="text-gray-500 text-sm">
              © 2025 <span className="text-cyan-400 font-semibold">AKS GlobalTech</span>. 
              Crafting future tech leaders since 2020.
            </p>
            <p className="text-xs text-gray-600 mt-1">Made with <span className="text-red-500">♥</span> in India</p>
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-8 text-sm">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-gray-500 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-6">
            {[
              { Icon: Twitter, label: "Twitter", color: "hover:text-cyan-400" },
              { Icon: Github, label: "GitHub", color: "hover:text-white" },
              { Icon: Linkedin, label: "LinkedIn", color: "hover:text-blue-400" },
              { Icon: Mail, label: "Email", color: "hover:text-pink-400" },
            ].map(({ Icon, label, color }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className={`text-gray-400 ${color} transition-all duration-300 hover:scale-125 hover:shadow-lg hover:shadow-current/30 p-3 rounded-full bg-gray-900/50 backdrop-blur border border-gray-800`}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Final Touch */}
        <div className="text-center mt-12">
          <p className="text-xs text-gray-600 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Trusted by 20,000+ developers across India
            <Sparkles className="w-4 h-4 text-purple-400" />
          </p>
        </div>
      </div>
    </footer>
  );
}