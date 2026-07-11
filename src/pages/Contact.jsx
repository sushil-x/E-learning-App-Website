 function Contact({ theme }) {
  return (
    <div
      className={`min-h-screen py-16 px-6 ${
        theme === "dark"
          ? "bg-gradient-to-br from-slate-900 via-indigo-900 to-black"
          : "bg-gradient-to-br from-cyan-100 via-blue-100 to-indigo-200"
      }`}
    >
      {/* Heading */}
      <h1
        className={`text-5xl font-bold text-center mb-5 ${
          theme === "dark" ? "text-white" : "text-cyan-700"
        }`}
      >
        Contact Us
      </h1>

      <p
        className={`text-center mb-10 ${
          theme === "dark" ? "text-gray-300" : "text-gray-700"
        }`}
      >
        We'd love to hear from you. Fill out the form below.
      </p>

      {/* Form + Why Choose Us */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">

        {/* Contact Form */}
        <div
          className={`rounded-2xl p-8 shadow-[0_0_35px_rgba(56,189,248,0.4)] ${
            theme === "dark"
              ? "bg-slate-800"
              : "bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600"
          }`}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-blue-400 rounded-lg p-3 mb-5 outline-none focus:border-blue-500 shadow-[0_0_25px_rgba(91,180,255,0.4)]"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-blue-400 rounded-lg p-3 mb-5 outline-none focus:border-blue-500 shadow-[0_0_25px_rgba(91,180,255,0.4)]"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full border border-gray-300 rounded-lg p-3 mb-5 outline-none focus:border-blue-500 shadow-[0_0_25px_rgba(91,180,255,0.4)]"
          ></textarea>

          <button className="w-full bg-cyan-600 text-white py-3 rounded-lg hover:bg-cyan-700 transition duration-300">
            Send Message
          </button>
        </div>

        {/* Why Choose Us */}
        <div
          className={`rounded-2xl shadow-[0_0_35px_rgba(56,189,248,0.4)] p-8 w-[420px] min-h-[430px] ${
            theme === "dark"
              ? "bg-slate-800"
              : "bg-purple-400"
          }`}
        >
          <h2
            className={`text-3xl font-bold mb-6 ${
              theme === "dark" ? "text-white" : "text-indigo-700"
            }`}
          >
            Why Choose Us?
          </h2>

          <ul
            className={`space-y-6 text-lg ${
              theme === "dark" ? "text-gray-300" : "text-gray-700"
            }`}
          >
            <li>✅ Easy Learning Platform</li>
            <li>✅ Practical Hands-on Courses</li>
            <li>✅ Expert Mentors</li>
            <li>✅ Career Focused Learning</li>
            <li>✅ Beginner Friendly Content</li>
            <li>✅ Responsive Support</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Contact;