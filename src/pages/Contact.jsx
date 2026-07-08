 function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-indigo-200 py-16 px-6">

      <h1 className="text-5xl font-bold text-center text-cyan-700 mb-5">
        Contact Us
      </h1>

      <p className="text-center text-gray-700 mb-10">
        We'd love to hear from you. Fill out the form below.
      </p>

      <div className="flex justify-center ">

       <div className="w-full max-w-lg rounded-2xl p-8 bg-gradient-to-br from-purple-550 via-purple-550 to-purple-500 shadow-[0_0_35px_rgba(56,189,248,0.4)]">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-blue-450 rounded-lg p-3 mb-5 outline-none focus:border-blue-500 shadow-[0_0_25px_rgba(91,280,108,0.4)]"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-blue-450 rounded-lg p-3 mb-5 outline-none focus:border-blue-500-4px shadow-[0_0_25px_rgba(91,280,108,0.4)]"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full border border-gray-300 rounded-lg p-3 mb-5 outline-none focus:border-blue-500 shadow-[0_0_25px_rgba(91,280,108,0.4)]"
          ></textarea>

          <button className="w-full bg-cyan-600 text-white py-3 rounded-lg hover:bg-cyan-700 transition duration-300">
            Send Message
          </button>

        </div>

      </div>

    </div>
  );
}

export default Contact;