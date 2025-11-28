import { Link } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function SignIn() {
  const handleSubmit = (e) => {
    e.preventDefault();

    // Example toast
    toast.loading("Checking credentials...", { id: "login" });

    setTimeout(() => {
      toast.success("Signed in successfully! 🚀", { id: "login" });
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 
      bg-gradient-to-br from-black via-[#0a0a0a] to-[#111]">

      <Toaster position="top-center" reverseOrder={false} />

      <div className="w-full max-w-md bg-[#0d0d0d]/70 backdrop-blur-xl shadow-2xl
        rounded-2xl p-8 sm:p-10 border border-gray-800/70">

        {/* Header */}
        <h2 className="text-3xl font-bold text-white text-center mb-3">
          Welcome Back
        </h2>
        <p className="text-gray-400 text-center mb-8 text-sm sm:text-base">
          Sign in to continue your learning journey
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">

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

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-gray-300 text-sm">
              <input
                type="checkbox"
                className="h-4 w-4 rounded bg-[#1a1a1a] border-gray-600"
              />
              <span>Remember me</span>
            </label>

            <Link
              to="/forgot-password"
              className="text-sm text-[#0ea5e9] hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* SIGN IN BUTTON */}
          <button
            type="submit"
            className="w-full bg-[#0ea5e9] hover:bg-[#0284c7] text-white py-3 
              rounded-lg font-medium transition-all shadow-lg shadow-[#0ea5e9]/20
              text-sm sm:text-base"
          >
            Sign In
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
          <span className="font-medium">Continue With Google</span>
        </button>

        {/* FOOTER */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Don't have an account?{" "}
          <Link to="/sign-up" className="text-[#0ea5e9] hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
