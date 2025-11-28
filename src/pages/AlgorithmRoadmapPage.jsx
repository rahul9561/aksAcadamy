import React from "react";
import { Link } from "react-router-dom";

// Roadmap Node Component
function Node({ label }) {
  return (
    <div className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow text-sm sm:text-base font-medium text-center">
      {label}
    </div>
  );
}

// Vertical line connector
function Line() {
  return <div className="h-6 w-px bg-gray-500 mx-auto"></div>;
}

export default function AlgorithmRoadmapPage() {
  return (
    <div className="flex flex-col lg:flex-row bg-[#1a1a1a] text-white min-h-screen">

      {/* LEFT SIDE ROADMAP */}
      <div className="flex-1 overflow-x-auto py-10 px-4 sm:px-6">
        <div className="flex flex-col items-center w-max mx-auto space-y-4">

          {/* Level 1 */}
          <Node label="Arrays & Hashing" />
          <Line />

          {/* Level 2 */}
          <div className="flex flex-wrap gap-4 justify-center max-w-full">
            <Node label="Two Pointers" />
            <Node label="Stack" />
          </div>

          <Line />

          {/* Level 3 */}
          <div className="flex flex-wrap gap-4 justify-center max-w-full">
            <Node label="Binary Search" />
            <Node label="Sliding Window" />
            <Node label="Linked List" />
          </div>

          <Line />
          <Node label="Trees" />
          <Line />

          {/* Level 4 */}
          <div className="flex flex-wrap gap-4 justify-center max-w-full">
            <Node label="Tries" />
            <Node label="Heap / Priority Queue" />
            <Node label="Backtracking" />
          </div>

          <Line />

          {/* Level 5 */}
          <div className="flex flex-wrap gap-4 justify-center max-w-full">
            <Node label="Intervals" />
            <Node label="Greedy" />
            <Node label="Advanced Graphs" />
            <Node label="Graphs" />
            <Node label="1-D DP" />
          </div>

          <Line />

          {/* Level 6 */}
          <div className="flex flex-wrap gap-4 justify-center max-w-full">
            <Node label="2-D DP" />
            <Node label="Bit Manipulation" />
          </div>

          <Line />

          <Node label="Math & Geometry" />
        </div>
      </div>

      {/* RIGHT SIDEBAR */}
      <div className="w-full lg:w-80 bg-[#111] border-t lg:border-l border-gray-700 p-6 flex flex-col justify-between">

        <div>
          <h2 className="text-xl font-bold mb-6 text-center">Select Roadmap</h2>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-8">
            <button className="px-4 py-2 bg-blue-600 rounded-full text-white text-sm font-medium">
              Algorithms
            </button>

            <Link
              to="/courses"
              className="px-4 py-2 bg-gray-800 rounded-full text-gray-300 text-sm"
            >
              Courses
            </Link>
          </div>

          {/* Progress Bar */}
          <div className="text-center text-gray-300 mb-2">(0 / 150)</div>

          <div className="w-full h-2 bg-gray-700 rounded-full mb-10">
            <div className="h-2 bg-blue-500 rounded-full w-0"></div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-between text-gray-400 text-sm px-4">
          <button>Reset</button>
          <button>?</button>
          <button>⚙️</button>
        </div>

      </div>
    </div>
  );
}
