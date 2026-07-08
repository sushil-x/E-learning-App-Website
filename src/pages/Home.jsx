 function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 py-16 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h1 className="text-5xl font-bold text-center text-blue-700 mb-5">
          Welcome to SS E-learning App..
        </h1>

        {/* Description */}
        <p className="text-center text-gray-700 text-lg leading-8 max-w-4xl mx-auto mb-14">
          EduLearn is a simple and modern online learning platform designed to
          help students improve their knowledge and technical skills. Our goal
          is to provide an easy learning experience with well-organized courses,
          a clean interface, and a user-friendly environment where everyone can
          learn and grow at their own pace.
        </p>

        {/* Cards */}
        <div className=" grid md:grid-cols-2 gap-8">

          {/* Card 1 */}
          <div className="bg-purple-400 rounded-2xl shadow-lg p-8 text-center hover:scale-105 hover:shadow-2xl transition duration-300">
            <div className="text-5xl mb-4">📚</div>

            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              Online Courses
            </h2>

            <p className="text-gray-600 leading-7">
              Discover a variety of online courses designed to improve your
              programming skills and build a strong foundation in modern
              technologies.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-purple-400 rounded-2xl shadow-lg p-8 text-center hover:scale-105 hover:shadow-2xl transition duration-300">
            <div className="text-5xl mb-4">💻</div>

            <h2 className="text-2xl font-bold text-indigo-700 mb-3">
              Skill Development
            </h2>

            <p className="text-gray-600 leading-7">
              Learn practical concepts through simple content and improve your
              confidence by developing technical skills for future career
              opportunities.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;