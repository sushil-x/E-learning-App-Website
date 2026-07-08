 function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-indigo-100 py-16 px-6">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h1 className="text-5xl font-bold text-center text-purple-700 mb-5">
          About section..!
        </h1>

        {/* Description */}
        <p className="text-center text-gray-700 text-lg leading-8 max-w-3xl mx-auto mb-12">
          EduLearn is a simple online learning platform created to help
          students learn new skills in an easy and organized way. Our aim is
          to provide a better learning experience with a clean and user-friendly
          interface.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Mission */}
          <div className="bg-purple-400 rounded-2xl shadow-lg p-8 text-center hover:scale-105 hover:shadow-2xl transition duration-300">

            <div className="text-5xl mb-4">🎯</div>

            <h2 className="text-2xl font-bold text-purple-700 mb-3">
              Our Goal..
            </h2>

            <p className="text-gray-600 leading-7">
              To make learning simple, accessible, and enjoyable for every
              student through modern online education.
            </p>

          </div>

          {/* Vision */}
          <div className="bg-purple-400 rounded-2xl shadow-lg p-8 text-center hover:scale-105 hover:shadow-2xl transition duration-300">

            <div className="text-5xl mb-4">🚀</div>

            <h2 className="text-2xl font-bold text-indigo-700 mb-3">
              Our Vision
            </h2>

            <p className="text-gray-600 leading-7">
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