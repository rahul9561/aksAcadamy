import {
  Code2,
  Database,
  Cloud,
  GitBranch,
  Shield,
  Cpu,
  Laptop,
  Globe,
} from "lucide-react";

// Pexels images (better quality + corrected count)
const pexelsImages = [
  "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/4974914/pexels-photo-4974914.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/4144094/pexels-photo-4144094.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800",
];

// REAL corrected course list
const courses = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description: "Master React, Node.js, Django, REST API, SQL & deployment.",
    lessons: 150,
    duration: "40 hrs",
    level: "Beginner – Advanced",
    price: 4999,
    color: "bg-blue-500",
  },
  {
    icon: Database,
    title: "Data Science",
    description: "Python, Pandas, NumPy, SQL, statistics, EDA & ML foundations.",
    lessons: 80,
    duration: "25 hrs",
    level: "Intermediate",
    price: 3999,
    color: "bg-green-500",
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    description: "AWS, Azure & GCP essentials with real deployment labs.",
    lessons: 120,
    duration: "35 hrs",
    level: "Intermediate",
    price: 7999,
    color: "bg-purple-500",
  },
  {
    icon: GitBranch,
    title: "UI/UX Development",
    description: "Figma, wireframes, design systems & responsive prototyping.",
    lessons: 60,
    duration: "20 hrs",
    level: "Advanced",
    price: 6999,
    color: "bg-orange-500",
  },
  {
    icon: Shield,
    title: "Cyber Security",
    description: "Ethical hacking, penetration testing & threat prevention.",
    lessons: 90,
    duration: "30 hrs",
    level: "Intermediate",
    price: 5499,
    color: "bg-red-500",
  },
  {
    icon: Cpu,
    title: "DSA in Python",
    description: "Data Structures, algorithms & competitive coding in Python.",
    lessons: 100,
    duration: "45 hrs",
    level: "Advanced",
    price: 8999,
    color: "bg-indigo-500",
  },
  {
    icon: Laptop,
    title: "DSA in Java",
    description: "Master Java fundamentals + DSA for placements & interviews.",
    lessons: 110,
    duration: "50 hrs",
    level: "Beginner",
    price: 7999,
    color: "bg-teal-500",
  },
  {
    icon: Globe,
    title: "Machine Learning",
    description: "ML algorithms, model building, deployment & real datasets.",
    lessons: 95,
    duration: "30 hrs",
    level: "Beginner – Intermediate",
    price: 5999,
    color: "bg-yellow-500",
  },
];

// Attach unique images correctly
const coursesWithImages = courses.map((course, i) => ({
  ...course,
  image: pexelsImages[i % pexelsImages.length],
}));

export default function CoursesPage() {
  return (
    <section id="courses" className="bg-black py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* TITLE */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Our Courses
          </h2>
          <p className="text-lg text-gray-400 mt-3 max-w-2xl mx-auto">
            Explore career-focused programs created by industry experts.
          </p>
        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {coursesWithImages.map((course, index) => (
            <div
              key={index}
              className="bg-[#0d0d0d] rounded-xl border border-gray-800 
              hover:border-[#0ea5e9] transition-all hover:shadow-xl 
              group cursor-pointer overflow-hidden flex flex-col"
            >
              {/* IMAGE */}
              <div className="h-40 sm:h-48 lg:h-44 w-full overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6 flex flex-col flex-grow">
                <div
                  className={`w-12 h-12 ${course.color} rounded-lg flex items-center justify-center mb-4`}
                >
                  <course.icon className="w-6 h-6 text-white" />
                </div>

                <h4 className="text-xl font-bold text-white">{course.title}</h4>

                <p className="text-gray-400 mt-2 text-sm flex-grow">
                  {course.description}
                </p>

                <div className="flex justify-between text-sm text-gray-500 mt-4">
                  <span>{course.lessons} lessons</span>
                  <span>{course.duration}</span>
                </div>

                <div className="flex justify-between items-center mt-5">
                  <span className="text-lg font-bold text-white">
                    ₹{course.price}
                  </span>
                  <button className="px-3 py-1.5 bg-[#0ea5e9] text-white text-sm rounded-lg hover:bg-[#0284c7] transition-all">
                    Add to Cart
                  </button>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-xs px-3 py-1 bg-gray-800 text-gray-300 rounded-full">
                    {course.level}
                  </span>

                  <button className="text-[#0ea5e9] font-medium text-sm hover:underline">
                    Learn More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
