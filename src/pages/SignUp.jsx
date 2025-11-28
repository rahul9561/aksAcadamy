import { Link } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function SignUp() {
  const handleSubmit = (e) => {
    e.preventDefault();

    toast.loading("Creating your account...", { id: "signup" });

    setTimeout(() => {
      toast.success("Account created successfully! 🎉", { id: "signup" });
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 
      bg-gradient-to-br from-black via-[#0a0a0a] to-[#111]">

      <Toaster position="top-center" reverseOrder={false} />

      <div className="w-full max-w-md bg-[#0d0d0d]/70 backdrop-blur-xl 
        shadow-2xl rounded-2xl p-8 sm:p-10 border border-gray-800/70">

        {/* Header */}
        <h2 className="text-3xl font-bold text-white text-center mb-3">
          Create an Account
        </h2>
        <p className="text-gray-400 text-center mb-8 text-sm sm:text-base">
          Join us and start your learning journey!
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="John Doe"
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#161616] 
                  border border-gray-700 text-gray-100 
                  focus:ring-2 focus:ring-[#0ea5e9] focus:border-[#0ea5e9]
                  transition text-sm sm:text-base"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
              <input
                type="email"
                placeholder="example@mail.com"
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#161616] 
                  border border-gray-700 text-gray-100 
                  focus:ring-2 focus:ring-[#0ea5e9] focus:border-[#0ea5e9]
                  transition text-sm sm:text-base"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#161616] 
                  border border-gray-700 text-gray-100 
                  focus:ring-2 focus:ring-[#0ea5e9] focus:border-[#0ea5e9]
                  transition text-sm sm:text-base"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#161616] 
                  border border-gray-700 text-gray-100 
                  focus:ring-2 focus:ring-[#0ea5e9] focus:border-[#0ea5e9]
                  transition text-sm sm:text-base"
              />
            </div>
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full bg-[#0ea5e9] hover:bg-[#0284c7] text-white py-3 
            rounded-lg font-medium transition-all text-sm sm:text-base
            shadow-lg shadow-[#0ea5e9]/20"
          >
            Create Account
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center justify-center my-6">
          <div className="h-px bg-gray-700 w-full"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="h-px bg-gray-700 w-full"></div>
        </div>

        {/* Google Button */}
        <button
          className="w-full py-3 border border-gray-700 rounded-lg 
          flex items-center justify-center gap-3 hover:bg-[#1a1a1a]/60 
          transition text-sm sm:text-base text-gray-200"
        >
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            className="w-5"
            alt="Google"
          />
          <span className="font-medium">Sign Up With Google</span>
        </button>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Already have an account?{" "}
          <Link to="/sign-in" className="text-[#0ea5e9] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
