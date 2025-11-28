import { Code2, Database, Cloud, GitBranch, Shield, Cpu } from "lucide-react";
import { Link } from "react-router-dom";

const courses = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Master the fundamentals of DSA with interactive lessons and coding challenges.",
    lessons: 150,
    duration: "40 hrs",
    level: "Beginner to Advanced",
    color: "bg-blue-500",
  },
  {
    icon: Code2,
    title: "Data Science",
    description:
      "Master the fundamentals of DSA with interactive lessons and coding challenges.",
    lessons: 150,
    duration: "40 hrs",
    level: "Beginner to Advanced",
    color: "bg-blue-500",
  },
  {
    icon: Code2,
    title: "Data Structures & Algorithms",
    description:
      "Master the fundamentals of DSA with interactive lessons and coding challenges.",
    lessons: 150,
    duration: "40 hrs",
    level: "Beginner to Advanced",
    color: "bg-blue-500",
  },
  {
    icon: Database,
    title: "UI/UX Development",
    description:
      "Learn SQL, NoSQL, database design, and optimization techniques.",
    lessons: 80,
    duration: "25 hrs",
    level: "Intermediate",
    color: "bg-green-500",
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    description:
      "Master AWS, Azure, and GCP with hands-on projects and certifications.",
    lessons: 120,
    duration: "35 hrs",
    level: "Intermediate",
    color: "bg-purple-500",
  },
  {
    icon: GitBranch,
    title: "DSA in Python",
    description:
      "Design scalable systems and ace your technical interviews.",
    lessons: 60,
    duration: "20 hrs",
    level: "Advanced",
    color: "bg-orange-500",
  },
  {
    icon: Shield,
    title: "DSA in Java",
    description:
      "Learn security principles, ethical hacking, and threat prevention.",
    lessons: 90,
    duration: "30 hrs",
    level: "Intermediate",
    color: "bg-red-500",
  },
  {
    icon: Cpu,
    title: "Machine Learning",
    description:
      "Build intelligent systems with Python, TensorFlow, and PyTorch.",
    lessons: 100,
    duration: "45 hrs",
    level: "Advanced",
    color: "bg-indigo-500",
  },
];

export function Courses() {
  return (
    <section
      id="courses"
      className="bg-[#0d0d0d] py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Popular Courses
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Choose from our comprehensive library of IT courses designed by
            industry experts
          </p>
        </div>

        {/* Grid */}
        <div className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-3 
          xl:grid-cols-4 
          gap-6
        ">
          {courses.map((course, index) => (
            <div
              key={index}
              className="
                bg-[#1a1a1a]
                rounded-xl p-6 
                border border-gray-800 
                hover:border-[#0ea5e9] 
                transition-all 
                hover:shadow-xl 
                group cursor-pointer
              "
            >
              {/* Icon Box */}
              <div
                className={`w-12 h-12 ${course.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <course.icon className="w-6 h-6 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                {course.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-4 text-sm">
                {course.description}
              </p>

              {/* Details */}
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>{course.lessons} lessons</span>
                <span>{course.duration}</span>
              </div>

              {/* Level + Button */}
              <div className="flex items-center justify-between">
                <span className="text-xs px-3 py-1 bg-gray-800 text-gray-300 rounded-full">
                  {course.level}
                </span>
                <button className="text-[#0ea5e9] font-medium text-sm hover:underline">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link to="/courses"
            className="
              px-8 py-3 
              text-base font-medium 
              text-[#0ea5e9] 
              border-2 border-[#0ea5e9] 
              rounded-lg 
              hover:bg-[#0ea5e9] 
              hover:text-white 
              transition-all
            "
          >
            View All Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
