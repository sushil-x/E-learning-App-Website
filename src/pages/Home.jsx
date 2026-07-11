import { useState } from "react";

function Home({ theme }) {
  const [count, setCount] = useState(0);

  return (
    <div
      className={`min-h-screen py-16 px-6 ${theme === "dark"
        ? "bg-gradient-to-br from-slate-900 via-indigo-900 to-black"
        : "bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100"
        }`}
    >
      <div className="max-w-6xl mx-auto">

        {/* Hero Section */}
        <div className="text-center">

          <h1
            className={`text-5xl font-bold mb-6 ${theme === "dark" ? "text-white" : "text-blue-700"
              }`}
          >
            Welcome to SS E-Learning Platform
          </h1>

          <p
            className={`text-lg max-w-3xl mx-auto leading-8 ${theme === "dark" ? "text-gray-300" : "text-gray-700"
              }`}
          >
            Learn programming in a simple and interactive way. Build your
            skills with modern technologies and improve your career through
            quality online learning.
          </p>

        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">

          <div
            className={`rounded-2xl p-8 shadow-xl hover:scale-105 transition ${theme === "dark"
              ? "bg-slate-800"
              : "bg-purple-400"
              }`}
          >
            <div className="text-5xl mb-4">📚</div>

            <h2
              className={`text-2xl font-bold mb-3 ${theme === "dark"
                ? "text-white"
                : "text-blue-700"
                }`}
            >
              Online Courses
            </h2>

            <p
              className={`leading-7 ${theme === "dark"
                ? "text-gray-300"
                : "text-gray-700"
                }`}
            >
              Learn HTML, CSS, JavaScript and React with easy examples and
              practical projects.
            </p>

          </div>

          <div
            className={`rounded-2xl p-8 shadow-xl hover:scale-105 transition ${theme === "dark"
              ? "bg-slate-800"
              : "bg-purple-400"
              }`}
          >
            <div className="text-5xl mb-4">💻</div>

            <h2
              className={`text-2xl font-bold mb-3 ${theme === "dark"
                ? "text-white"
                : "text-blue-700"
                }`}
            >
              Skill Development
            </h2>

            <p
              className={`leading-7 ${theme === "dark"
                ? "text-gray-300"
                : "text-gray-700"
                }`}
            >
              Improve your coding skills by learning modern web development
              technologies step by step.
            </p>

          </div>

        </div>

        {/* Visitor Counter */}

        <div className="mt-16 text-center">

          <h2
            className={`text-3xl font-bold mb-6 ${theme === "dark" ? "text-white" : "text-blue-700"
              }`}
          >
            Visitor Counter
          </h2>

          <div
            className={`text-5xl font-bold mb-8 ${theme === "dark" ? "text-yellow-300" : "text-purple-700"
              }`}
          >
            {count}
          </div>

          <div className="flex justify-center gap-5">

            <button
              onClick={() => setCount(count + 1)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-lg transition duration-300"
            >
              Count +
            </button>

            <button
              onClick={() => setCount(0)}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl shadow-lg transition duration-300"
            >
              Reset
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;