 function About ({theme}){

  return (
    <div
      className={`min-h-screen py-16 px-6 ${
        theme === "dark"
          ? "bg-gradient-to-br from-slate-900 via-indigo-900 to-black"
          : "bg-gradient-to-br from-purple-100 via-blue-100 to-indigo-100"
      }`}
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h1
          className={`text-5xl font-bold text-center mb-5 ${
            theme === "dark" ? "text-white" : "text-purple-700"
          }`}
        >
          About Section..!
        </h1>

        {/* Description */}
        <p
          className={`text-center text-lg leading-8 max-w-3xl mx-auto mb-12 ${
            theme === "dark" ? "text-gray-300" : "text-gray-700"
          }`}
        >
          EduLearn is a simple online learning platform created to help
          students learn new skills in an easy and organized way. Our aim is
          to provide a better learning experience with a clean and user-friendly
          interface.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Goal */}
          <div
            className={`rounded-2xl shadow-lg p-8 text-center hover:scale-105 hover:shadow-2xl transition duration-300 ${
              theme === "dark" ? "bg-slate-800" : "bg-purple-400"
            }`}
          >
            <div className="text-5xl mb-4">🎯</div>

            <h2
              className={`text-2xl font-bold mb-3 ${
                theme === "dark" ? "text-white" : "text-purple-700"
              }`}
            >
              Our Goal
            </h2>

            <p
              className={`leading-7 ${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
              }`}
            >
              To make learning simple, accessible, and enjoyable for every
              student through modern online education.
            </p>
          </div>

          {/* Vision */}
          <div
            className={`rounded-2xl shadow-lg p-8 text-center hover:scale-105 hover:shadow-2xl transition duration-300 ${
              theme === "dark" ? "bg-slate-800" : "bg-purple-400"
            }`}
          >
            <div className="text-5xl mb-4">🚀</div>

            <h2
              className={`text-2xl font-bold mb-3 ${
                theme === "dark" ? "text-white" : "text-indigo-700"
              }`}
            >
              Our Vision
            </h2>

            <p
              className={`leading-7 ${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
              }`}
            >
              To inspire students to grow their knowledge and build a successful
              future with continuous learning.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default About;