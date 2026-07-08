 function Courses() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 py-16 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h1 className="text-5xl font-bold text-center text-blue-700 mb-5">
          Explore Our Courses..!
        </h1>

        {/* Description */}
        <p className="text-center text-gray-700 text-lg leading-8 max-w-3xl mx-auto mb-12">
          Explore our popular courses designed to improve your programming
          skills and build a strong foundation in web development.
        </p>

        {/* Course Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-skyblue-500 rounded-2xl shadow-lg p-6 text-center hover:scale-105 hover:shadow-2xl transition duration-300">
            <div className="text-5xl mb-4">🌐</div>
            <h2 className="text-2xl font-bold text-blue-700 mb-3">HTML</h2>
            <p className="text-gray-600 mb-5">
              Learn the basics of creating web pages.
            </p>

            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Explore Course
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-e- from-pink-200 via-blue-350 rounded-2xl shadow-lg p-6 text-center hover:scale-105 hover:shadow-2xl transition duration-300">
            <div className="text-5xl mb-4">🎨</div>
            <h2 className="text-2xl font-bold text-purple-700 mb-3">CSS</h2>
            <p className="text-gray-600 mb-5">
              Design attractive and responsive websites.
            </p>

            <button className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition">
              Explore Course
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-navyblue-500 rounded-2xl shadow-lg p-6 text-center hover:scale-105 hover:shadow-2xl transition duration-300">
            <div className="text-5xl mb-4">⚡</div>
            <h2 className="text-2xl font-bold text-yellow-600 mb-3">JavaScript</h2>
            <p className="text-gray-600 mb-5">
              Make your websites interactive and dynamic.
            </p>

            <button className="bg-yellow-500 text-white px-5 py-2 rounded-lg hover:bg-yellow-600 transition">
              Explore Course
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Courses;