import { Star } from "lucide-react";

// ------- DUPLICATE ARRAY FOR PERFECT INFINITE LOOP -------
const reviews = [
  {
    name: "Aarav Sharma",
    role: "Full-Stack Student",
    review: "The courses are super beginner-friendly. I built projects within the first week!",
    rating: 5,
  },
  {
    name: "Simran Kaur",
    role: "Python Learner",
    review: "The teaching style is clear and easy to understand. The coding challenges helped me a lot.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "DSA Student",
    review: "Amazing platform! Helped me crack multiple coding rounds during placements.",
    rating: 4,
  },
  {
    name: "Mira Patel",
    role: "Java Developer",
    review: "The interview prep guide is fantastic. It boosted my confidence a lot!",
    rating: 5,
  },
  {
    name: "Aditya Rao",
    role: "Backend Engineer",
    review: "Hands-on projects helped me understand complex backend concepts easily.",
    rating: 4,
  },
  {
    name: "Neha Gupta",
    role: "Beginner Coder",
    review: "This platform made my coding journey fun and structured.",
    rating: 5,
  },
];
const sliderReviews = [...reviews, ...reviews]; // Duplicate for infinite loop

export function StudentReviews() {
  return (
    <section id="reviews" className="bg-[#1a1a1a] py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            What Our Students Say
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Real feedback from learners who transformed their careers.
          </p>
        </div>

        {/* -------- SLIDER CONTAINER -------- */}
        <div className="relative w-full overflow-hidden">
          <div
            className="flex gap-8 animate-slide"
            style={{ width: `${sliderReviews.length * 350}px` }}
          >
            {sliderReviews.map((student, index) => (
              <div
                key={index}
                className="bg-[#0d0d0d] w-[320px] rounded-2xl border-2 p-8 border-gray-800 hover:border-[#0ea5e9] transition-all flex-shrink-0"
              >
                <div className="flex items-center mb-6">

                  {/* Avatar (first letter) */}
                  <div className="w-14 h-14 rounded-full bg-[#0ea5e9] text-white flex items-center justify-center text-xl font-bold mr-4">
                    {student.name.charAt(0)}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">{student.name}</h3>
                    <p className="text-sm text-gray-400">{student.role}</p>
                  </div>
                </div>

                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                  “{student.review}”
                </p>

                <div className="flex">
                  {Array(student.rating)
                    .fill(null)
                    .map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-500 fill-yellow-500"
                      />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* -------- SLIDER ANIMATION CSS -------- */}
      <style>{`
        @keyframes slide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-slide {
          animation: slide 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
