import { TrendingUp, Users, Award, BookOpen } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "100,000+",
    label: "Active Learners",
    color: "text-blue-500",
  },
  {
    icon: BookOpen,
    value: "500+",
    label: "Expert-Led Courses",
    color: "text-green-500",
  },
  {
    icon: Award,
    value: "50,000+",
    label: "Certificates Issued",
    color: "text-purple-500",
  },
  {
    icon: TrendingUp,
    value: "95%",
    label: "Success Rate",
    color: "text-orange-500",
  },
];

export function Stats() {
  return (
    <section className="bg-black py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-y border-gray-800">
      <div className="max-w-7xl mx-auto">

        {/* Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center flex flex-col items-center">

              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gray-900 rounded-full flex items-center justify-center shadow-sm">
                  <stat.icon className={`w-7 h-7 sm:w-8 sm:h-8 ${stat.color}`} />
                </div>
              </div>

              {/* Value */}
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1">
                {stat.value}
              </div>

              {/* Label */}
              <div className="text-sm sm:text-base text-gray-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
