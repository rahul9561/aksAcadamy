import { Video, FileText, Trophy, Users, Zap, MessageSquare } from "lucide-react";

const features = [
  {
    icon: Video,
    title: "Video Lessons",
    description:
      "High-quality video tutorials with detailed explanations and real-world examples",
  },
  {
    icon: FileText,
    title: "Interactive Coding",
    description:
      "Practice coding directly in your browser with instant feedback and hints",
  },
  {
    icon: Trophy,
    title: "Challenges & Contests",
    description:
      "Test your skills with daily challenges and compete with other learners",
  },
  {
    icon: Users,
    title: "Community Support",
    description:
      "Join thousands of learners and get help from experienced mentors",
  },
  {
    icon: Zap,
    title: "Progress Tracking",
    description:
      "Monitor your learning journey with detailed analytics and achievements",
  },
  {
    icon: MessageSquare,
    title: "Discussion Forums",
    description:
      "Engage in technical discussions and share knowledge with peers",
  },
];

export function Features() {
  return (
    <section id="practice" className="bg-[#0d0d0d] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Everything You Need to Excel
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Comprehensive tools and resources to accelerate your learning journey
          </p>
        </div>

        {/* Grid */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6 sm:gap-8
          "
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="
                bg-[#1a1a1a]
                rounded-xl 
                p-6 sm:p-8 
                border border-gray-800
                hover:border-[#0ea5e9]
                transition-all 
                hover:shadow-xl 
                group
              "
            >

              {/* Icon */}
              <div
                className="
                  w-14 h-14 
                  bg-[#0ea5e9]/20 
                  rounded-xl 
                  flex items-center justify-center 
                  mb-6 
                  group-hover:bg-[#0ea5e9] 
                  transition-all
                "
              >
                <feature.icon className="w-7 h-7 text-[#0ea5e9] group-hover:text-white transition-colors" />
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm sm:text-base">
                {feature.description}
              </p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
