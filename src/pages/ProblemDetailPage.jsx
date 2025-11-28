import React, { useState, useEffect, useRef } from "react";
import { problemsData, getProblemById } from "../data/problemsData";

const ProblemDetailPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedProblemId, setSelectedProblemId] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [pyodide, setPyodide] = useState(null);
  const pyodideReady = useRef(false);

  const currentProblem = getProblemById(selectedProblemId);
  const [code, setCode] = useState(
    currentProblem?.starterCode[selectedLanguage] || ""
  );

  // Load Pyodide (only once)
  useEffect(() => {
    if (selectedLanguage === "python" && !pyodideReady.current) {
      const loadPyodideScript = async () => {
        setIsRunning(true);
        setOutput("Loading Python engine... (first time only)");
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.1/full/pyodide.js";
        script.onload = async () => {
          const pd = await window.loadPyodide();
          await pd.loadPackage("micropip");
          setPyodide(pd);
          pyodideReady.current = true;
          setIsRunning(false);
          setOutput("Python ready! Click Run Code");
        };
        document.body.appendChild(script);
      };
      loadPyodideScript();
    }
  }, [selectedLanguage]);

  // Update starter code when problem/language changes
  useEffect(() => {
    if (currentProblem) {
      setCode(currentProblem.starterCode[selectedLanguage] || "");
      setOutput("");
    }
  }, [selectedLanguage, selectedProblemId, currentProblem]);

  if (!currentProblem) {
    return <div className="text-white p-4">Problem not found</div>;
  }

  // Execute Code
  const runCode = async () => {
    setIsRunning(true);
    setOutput("Running...");

    let result = "";
    try {
      if (selectedLanguage === "javascript") {
        // Capture console.log
        const logs = [];
        const originalLog = console.log;
        console.log = (...args) => logs.push(args.join(" "));

        // Create function with test cases
        const func = new Function("console", code + "\nreturn solution;");
        const solution = func(console);

        // Run test cases
        currentProblem.testCases.forEach((test, i) => {
          try {
            const output = solution(...test.input);
            const passed = JSON.stringify(output) === JSON.stringify(test.expected);
            logs.push(`\nTest Case ${i + 1}: ${passed ? "Passed" : "Failed"}`);
            if (!passed) {
              logs.push(`   Expected: ${JSON.stringify(test.expected)}`);
              logs.push(`   Got: ${JSON.stringify(output)}`);
            }
          } catch (e) {
            logs.push(`\nTest Case ${i + 1}: Error - ${e.message}`);
          }
        });

        console.log = originalLog;
        result = logs.join("\n");

      } else if (selectedLanguage === "python" && pyodide) {
        // Clear previous output
        pyodide.runPython("import sys; from io import StringIO; sys.stdout = StringIO()");

        // Run user code + test cases
        let testScript = code + "\n\n";
        currentProblem.testCases.forEach((test, i) => {
          const args = test.input.map(arg => JSON.stringify(arg)).join(", ");
          testScript += `
try:
    result = solution(${args})
    expected = ${JSON.stringify(test.expected)}
    if result == expected:
        print(f"Test Case {i + 1}: Passed")
    else:
        print(f"Test Case {i + 1}: Failed")
        print(f"   Expected: {expected}")
        print(f"   Got: {result}")
except Exception as e:
    print(f"Test Case {i + 1}: Error - {str(e)}")
`;
        });

        pyodide.runPython(testScript);
        result = pyodide.globals.get("sys").stdout.getvalue();
      }

      setOutput(result || "No output");
    } catch (err) {
      setOutput(`Error: ${err.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const diffText = {
    Easy: "text-green-400",
    Medium: "text-yellow-400",
    Hard: "text-red-400",
  }[currentProblem.difficulty];

  const diffBg = {
    Easy: "bg-green-700",
    Medium: "bg-yellow-700",
    Hard: "bg-red-700",
  }[currentProblem.difficulty];

  return (
    <div className="flex min-h-screen bg-[#0d0d0d] text-white">

      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-gray-800 px-4 py-3 rounded-lg shadow-lg"
      >
        Menu
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static top-0 left-0 h-full w-72 bg-[#111] border-r border-gray-800 p-5 overflow-y-auto
        transition-transform duration-300 z-40 shadow-2xl
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-cyan-400">Problems</h2>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            Close
          </button>
        </div>

        <div className="space-y-2">
          {problemsData.map((p) => (
            <div
              key={p.id}
              onClick={() => {
                setSelectedProblemId(p.id);
                setSidebarOpen(false);
              }}
              className={`p-4 rounded-xl cursor-pointer transition-all ${
                selectedProblemId === p.id
                  ? "bg-gradient-to-r from-cyan-900/50 to-purple-900/50 border-2 border-cyan-500 shadow-lg shadow-cyan-500/20"
                  : "bg-gray-900 hover:bg-gray-800 border border-gray-800"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${
                  p.difficulty === "Easy" ? "text-green-400" :
                  p.difficulty === "Medium" ? "text-yellow-400" : "text-red-400"
                }`}>
                  {p.difficulty}
                </span>
                {selectedProblemId === p.id && <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>}
              </div>
              <p className="text-sm font-medium mt-1 truncate">{p.title}</p>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row">

        {/* Description Panel */}
        <div className="flex-1 border-r border-gray-800 overflow-y-auto">
          <div className="p-6 lg:p-8">
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-4 mb-3">
                <h1 className="text-3xl font-black text-white">
                  {currentProblem.id}. {currentProblem.title}
                </h1>
                <span className={`${diffBg} px-4 py-1.5 rounded-full font-bold text-sm`}>
                  {currentProblem.difficulty}
                </span>
              </div>
              <div className="flex gap-6 text-sm text-gray-400">
                <span>Acceptance: {currentProblem.acceptance}</span>
                <span>Submissions: {currentProblem.submissions}</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-8 border-b border-gray-700 mb-8">
              {["description", "solutions", "submissions"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 font-semibold capitalize transition-colors ${
                    activeTab === tab
                      ? "text-cyan-400 border-b-3 border-cyan-400"
                      : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Description Content */}
            {activeTab === "description" && (
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 leading-relaxed text-lg whitespace-pre-line">
                  {currentProblem.description}
                </p>

                {currentProblem.examples.map((ex, i) => (
                  <div key={i} className="my-6 bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Example {i + 1}</h3>
                    <pre className="bg-black/50 p-4 rounded-lg text-sm">
                      <strong>Input:</strong> {ex.input}<br/>
                      <strong>Output:</strong> {ex.output}<br/>
                      {ex.explanation && <><strong>Explanation:</strong> {ex.explanation}</>}
                    </pre>
                  </div>
                ))}

                <div className="mt-8">
                  <h3 className="text-xl font-bold mb-4">Constraints</h3>
                  <ul className="list-disc list-inside text-gray-300 space-y-1 text-sm">
                    {currentProblem.constraints.map((c, i) => (
                      <li key={i} dangerouslySetInnerHTML={{ __html: c }} />
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Code Editor Panel */}
        <div className="flex-1 flex flex-col bg-black">
          {/* Language & Controls */}
          <div className="flex justify-between items-center p-4 border-b border-gray-800 bg-gray-900">
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700 text-sm font-medium"
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
            </select>

            <div className="flex gap-3">
              <button
                onClick={() => setCode(currentProblem.starterCode[selectedLanguage])}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Editor */}
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 bg-[#1e1e1e] text-gray-100 p-6 font-mono text-sm leading-relaxed resize-none focus:outline-none"
            spellCheck={false}
            placeholder="// Write your code here..."
          />

          {/* Run & Submit */}
          <div className="p-4 border-t border-gray-800 bg-gray-900 flex gap-4">
            <button
              onClick={runCode}
              disabled={isRunning}
              className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-cyan-500/50 transition disabled:opacity-70"
            >
              {isRunning ? "Running..." : "Run Code"}
            </button>
            <button className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-green-500/50 transition">
              Submit
            </button>
          </div>

          {/* Output Console */}
          <div className="border-t border-gray-800 bg-black p-6 max-h-64 overflow-y-auto font-mono text-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-bold text-green-400">Output</span>
            </div>
            <pre className="text-gray-300 whitespace-pre-wrap">
              {output || "Click 'Run Code' to see results"}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemDetailPage;