import { CheckCircle2, Circle, ArrowDown } from "lucide-react";

const roadmapData = [
  {
    phase: "Phase 1",
    title: "Fundamentals",
    duration: "2-3 months",
    topics: [
      { name: "Programming Basics", completed: true },
      { name: "Data Types & Variables", completed: true },
      { name: "Control Flow", completed: true },
      { name: "Functions & Methods", completed: false },
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    phase: "Phase 2",
    title: "Core Concepts",
    duration: "3-4 months",
    topics: [
      { name: "Object-Oriented Programming", completed: false },
      { name: "Data Structures", completed: false },
      { name: "Algorithms & Complexity", completed: false },
      { name: "Design Patterns", completed: false },
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    phase: "Phase 3",
    title: "Backend Development",
    duration: "3-4 months",
    topics: [
      { name: "REST APIs", completed: false },
      { name: "Database Design", completed: false },
      { name: "Authentication & Security", completed: false },
      { name: "Server Architecture", completed: false },
    ],
    color: "from-orange-500 to-red-500",
  },
  {
    phase: "Phase 4",
    title: "Advanced Topics",
    duration: "4-6 months",
    topics: [
      { name: "System Design", completed: false },
      { name: "Microservices", completed: false },
      { name: "Cloud Computing", completed: false },
      { name: "DevOps & CI/CD", completed: false },
    ],
    color: "from-green-500 to-emerald-500",
  },
];

export function Roadmap() {
  return (
    <section id="roadmap" className="bg-[#0d0d0d] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Learning Roadmap
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Follow our structured path from beginner to expert with clear
            milestones and progress tracking
          </p>
        </div>

        {/* Roadmap Cards */}
        <div className="max-w-5xl mx-auto">
          {roadmapData.map((phase, index) => (
            <div key={index} className="relative">
              <div
                className="
                  bg-[#1a1a1a]
                  rounded-xl 
                  border-2 border-gray-800
                  p-6 sm:p-8 
                  mb-8 
                  hover:border-[#0ea5e9]
                  transition-all
                "
              >
                
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <div>
                    <p className="text-sm font-semibold text-[#0ea5e9] mb-1">
                      {phase.phase}
                    </p>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {phase.title}
                    </h3>
                    <p className="text-sm text-gray-400">
                      Estimated Duration: {phase.duration}
                    </p>
                  </div>

                  <div
                    className={`hidden sm:block w-16 h-16 rounded-full bg-gradient-to-br ${phase.color} opacity-20`}
                  ></div>
                </div>

                {/* Topics List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {phase.topics.map((topic, topicIndex) => (
                    <div
                      key={topicIndex}
                      className="
                        flex items-center space-x-3 
                        p-3 rounded-lg
                        bg-[#0d0d0d]
                        border border-gray-800
                      "
                    >
                      {topic.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-500 flex-shrink-0" />
                      )}

                      <span
                        className={`text-sm ${
                          topic.completed
                            ? "text-white font-medium"
                            : "text-gray-400"
                        }`}
                      >
                        {topic.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex-1 bg-gray-800 rounded-full h-2 mr-4">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r ${phase.color}`}
                      style={{
                        width: `${
                          (phase.topics.filter((t) => t.completed).length /
                            phase.topics.length) *
                          100
                        }%`,
                      }}
                    ></div>
                  </div>

                  <span className="text-sm font-medium text-gray-400">
                    {phase.topics.filter((t) => t.completed).length}/
                    {phase.topics.length}
                  </span>
                </div>
              </div>

              {/* Arrow Between Phases */}
              {index < roadmapData.length - 1 && (
                <div className="flex justify-center mb-8">
                  <ArrowDown className="w-6 h-6 text-[#0ea5e9] animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <button
            onClick={() => (window.location.href = "/contact")}
            className="
              px-8 py-3 
              text-base font-medium 
              text-white 
              bg-[#0ea5e9] 
              rounded-lg 
              hover:bg-[#0284c7] 
              transition-all 
              transform hover:scale-105 
              shadow-lg
            "
          >
            Start Your Journey
          </button>
        </div>
      </div>
    </section>
  );
}
