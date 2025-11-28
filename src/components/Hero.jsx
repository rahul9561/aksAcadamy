import { Play, Award } from "lucide-react";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="bg-black pt-16 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">

          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-[#0ea5e9]/20 rounded-full mb-6">
            <Award className="w-4 h-4 text-[#0ea5e9] mr-2" />
            <span className="text-sm font-medium text-[#0ea5e9]">
              Most Popular IT Learning Platform
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Master IT Skills with
            <span className="block text-[#0ea5e9]">
              Interactive Learning Paths
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Learn programming, data structures, algorithms, system design,
            and more with hands-on projects and real-world scenarios.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/contact" className="w-full sm:w-auto px-8 py-4 text-base font-medium text-white bg-[#0ea5e9] rounded-lg hover:bg-[#0284c7] transition-all hover:scale-105 shadow-lg">
              Start Learning Now
            </Link>

            <Link
              to="https://www.youtube.com/@AKS-TECH2025"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <button className="w-full sm:w-auto px-8 py-4 text-base font-medium text-gray-200 bg-gray-900 border-2 border-gray-700 rounded-lg hover:border-[#0ea5e9] transition-all flex items-center justify-center">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-8 border-t border-gray-700">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">500+</div>
              <div className="text-sm text-gray-400">Lessons</div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-white">100K+</div>
              <div className="text-sm text-gray-400">Students</div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-white">4.9/5</div>
              <div className="text-sm text-gray-400">Rating</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
