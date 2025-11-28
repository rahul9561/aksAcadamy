import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

// ProgressBar (JSX version)
const ProgressBar = ({ value, total }) => {
  const percent = (value / total) * 100;

  return (
    <div className="w-full h-2 bg-gray-700 rounded-full">
      <div
        className="h-2 bg-blue-500 rounded-full transition-all duration-300"
        style={{ width: `${percent}%` }}
      ></div>
    </div>
  );
};

// Categories array (JSX allows plain objects)
const categories = [
  { name: "Arrays & Hashing", done: 0, total: 9 },
  { name: "Two Pointers", done: 0, total: 5 },
  { name: "Sliding Window", done: 0, total: 6 },
  { name: "Stack", done: 0, total: 6 },
  { name: "Binary Search", done: 0, total: 7 },
  { name: "Linked List", done: 0, total: 11 },
  { name: "Trees", done: 0, total: 15 },
];

const PracticePage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#1a1a1a] text-white">

      {/* MOBILE TOP BAR */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-[#111] p-4 flex justify-between items-center border-b border-gray-700 z-50">
        <h1 className="text-xl font-bold">Menu</h1>
        <button onClick={() => setSidebarOpen(true)}>
          <Menu size={28} />
        </button>
      </div>

      {/* MOBILE SIDEBAR */}
      {sidebarOpen && (
        <aside className="fixed top-0 left-0 w-64 h-full bg-[#111] border-r border-gray-700 p-4 z-50 md:hidden animate-slideIn">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Menu</h2>
            <button onClick={() => setSidebarOpen(false)}>
              <X size={28} />
            </button>
          </div>

          <div className="space-y-3">
            <button className="w-full bg-gray-800 py-3 rounded-lg text-left px-3">Practice Problems</button>
            <button className="w-full bg-gray-800 py-3 rounded-lg text-left px-3">Company Tagged</button>
            <button className="w-full bg-gray-800 py-3 rounded-lg text-left px-3">Quizzes</button>
          </div>

          <div className="mt-10">
            <h3 className="text-sm text-gray-400 mb-2">Stats</h3>
            <p className="text-green-300">Easy — 0 / 28</p>
            <p className="text-yellow-300">Medium — 0 / 101</p>
            <p className="text-red-300">Hard — 0 / 21</p>
          </div>
        </aside>
      )}

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden md:flex flex-col w-64 bg-[#111] border-r border-gray-700 p-4">
        <h2 className="text-xl font-bold mb-6">Menu</h2>

        <div className="space-y-3">
          <button className="w-full bg-gray-800 py-3 rounded-lg text-left px-3">Practice Problems</button>
          <button className="w-full bg-gray-800 py-3 rounded-lg text-left px-3">Company Tagged</button>
          <button className="w-full bg-gray-800 py-3 rounded-lg text-left px-3">Quizzes</button>
        </div>

        <div className="mt-10">
          <h3 className="text-sm text-gray-400 mb-2">Stats</h3>
          <p className="text-green-300">Easy — 0 / 28</p>
          <p className="text-yellow-300">Medium — 0 / 101</p>
          <p className="text-red-300">Hard — 0 / 21</p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 mt-14 md:mt-0">

        <h1 className="text-2xl font-bold mb-6">Courses</h1>

        {/* COURSE BUTTONS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <button onClick={() => window.location.href = "/practices-questions"} className="bg-purple-700 p-4 rounded-xl w-60 shadow-md cursor-pointer"><h3 className="font-bold">Algorithms & Data Structures</h3></button>
          <button onClick={() => window.location.href = "/practices-questions"} className="bg-red-700 p-4 rounded-xl w-60 shadow-md cursor-pointer"><h3 className="font-bold">Advanced Algorithms</h3></button>
          <button onClick={() => window.location.href = "/practices-questions"} className="bg-blue-700 p-4 rounded-xl w-60 shadow-md cursor-pointer"><h3 className="font-bold">System Design for Beginners</h3></button>
        </div>

        <hr className="border-gray-700 mb-6" />

        {/* CATEGORY TABS */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button className="bg-gray-800 px-4 py-2 rounded-full">Core Skills</button>
          <button className="bg-pink-600 px-4 py-2 rounded-full">NeetCode 150</button>
          <button className="bg-rose-600 px-4 py-2 rounded-full">System Design</button>
        </div>

        {/* PROGRESS BAR TOTAL */}
        <div className="flex justify-between items-center mb-3">
          <div className="text-gray-300">0 / 150</div>
        </div>

        <ProgressBar value={0} total={150} />

        {/* SEARCH BAR */}
        <div className="mt-6 mb-4">
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-gray-900 border border-gray-600 p-3 rounded-lg focus:outline-none"
          />
        </div>

        {/* CATEGORY LIST */}
        <div className="space-y-4 mt-6">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="bg-gray-800 p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow"
            >
              <div className="font-semibold">{cat.name}</div>

              <div className="flex items-center gap-3 w-full sm:w-1/2">
                <span className="text-gray-400 text-sm">
                  ({cat.done} / {cat.total})
                </span>
                <ProgressBar value={cat.done} total={cat.total} />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default PracticePage;
