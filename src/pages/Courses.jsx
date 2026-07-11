 import { useState } from "react";

function Courses ({theme}){
  const [showCourses, setShowCourses] = useState(true);

  return (
    <div
      className={`min-h-screen py-16 px-6 ${
        theme === "dark"
          ? "bg-gradient-to-br from-slate-900 via-indigo-900 to-black"
          : "bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100"
      }`}
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h1
          className={`text-5xl font-bold text-center mb-5 ${
            theme === "dark" ? "text-white" : "text-blue-700"
          }`}
        >
          Explore Our Courses..!
        </h1>

        {/* Description */}
        <p
          className={`text-center text-lg leading-8 max-w-3xl mx-auto mb-12 ${
            theme === "dark" ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Explore our popular courses designed to improve your programming
          skills and build a strong foundation in web development.
        </p>

        {/* Show / Hide Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => setShowCourses(!showCourses)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-lg transition duration-300"
          >
            {showCourses ? "Hide Courses" : "Show Courses"}
          </button>
        </div>

        {/* Cards */}
        {showCourses && (
          <div className="grid md:grid-cols-3 gap-8">

            {/* HTML */}
            <div
              className={`rounded-2xl shadow-[0_0_25px_rgba(59,45,111,0.5)] p-6 text-center hover:scale-105 hover:shadow-2xl transition duration-300 ${
                theme === "dark"
                  ? "bg-slate-800"
                  : "bg-sky-200"
              }`}
            >
              <div className="text-5xl mb-4">🌐</div>

              <h2
                className={`text-2xl font-bold mb-3 ${
                  theme === "dark"
                    ? "text-white"
                    : "text-blue-700"
                }`}
              >
                HTML
              </h2>

              <p
                className={`mb-5 ${
                  theme === "dark"
                    ? "text-gray-300"
                    : "text-gray-600"
                }`}
              >
                Learn the basics of creating web pages.
              </p>

              <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                Explore Course
              </button>
            </div>

            {/* CSS */}
            <div
              className={`rounded-2xl shadow-[0_0_25px_rgba(59,45,111,0.5)] p-6 text-center hover:scale-105 hover:shadow-2xl transition duration-300 ${
                theme === "dark"
                  ? "bg-slate-800"
                  : "bg-gradient-to-br from-pink-200 to-blue-200"
              }`}
            >
              <div className="text-5xl mb-4">🎨</div>

              <h2
                className={`text-2xl font-bold mb-3 ${
                  theme === "dark"
                    ? "text-white"
                    : "text-purple-700"
                }`}
              >
                CSS
              </h2>

              <p
                className={`mb-5 ${
                  theme === "dark"
                    ? "text-gray-300"
                    : "text-gray-600"
                }`}
              >
                Design attractive and responsive websites.
              </p>

              <button className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition">
                Explore Course
              </button>
            </div>

            {/* JavaScript */}
            <div
              className={`rounded-2xl shadow-[0_0_25px_rgba(59,45,111,0.5)] p-6 text-center hover:scale-105 hover:shadow-2xl transition duration-300 ${
                theme === "dark"
                  ? "bg-slate-800"
                  : "bg-gradient-to-br from-yellow-400 to-sky-600"
              }`}
            >
              <div className="text-5xl mb-4">⚡</div>

              <h2
                className={`text-2xl font-bold mb-3 ${
                  theme === "dark"
                    ? "text-white"
                    : "text-yellow-700"
                }`}
              >
                JavaScript
              </h2>

              <p
                className={`mb-5 ${
                  theme === "dark"
                    ? "text-gray-300"
                    : "text-white"
                }`}
              >
                Make your websites interactive and dynamic.
              </p>

              <button className="bg-yellow-500 text-white px-5 py-2 rounded-lg hover:bg-yellow-600 transition">
                Explore Course
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Courses;