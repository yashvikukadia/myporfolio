import React from "react";

const Contact = () => {
  return (
 <>
    <section
      id="contact"
      className="py-20 px-5 text-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
    >
      <h2 className="text-4xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-200">
        Contact Me
      </h2>
      <p className="mb-8 text-lg text-gray-100">
        Want to work together? <span className="font-semibold">Let’s connect!</span>
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        <a
          href="mailto:your-email@example.com"
          className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl shadow-lg hover:bg-gray-200 transform hover:scale-105 transition duration-300"
        >
          Email
        </a>
        <a
          href="https://github.com/your-github"
          className="px-6 py-3 border-2 border-white rounded-xl font-bold shadow-lg hover:bg-white hover:text-indigo-600 transform hover:scale-105 transition duration-300"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/your-linkedin"
          className="px-6 py-3 border-2 border-white rounded-xl font-bold shadow-lg hover:bg-white hover:text-indigo-600 transform hover:scale-105 transition duration-300"
        >
          LinkedIn
        </a>
      </div>
    </section>

      {/* Contact Form Section */}
      <section className="py-20 px-5 bg-gray-50 text-gray-900">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-3xl font-bold mb-6 text-center text-purple-600">
            Send Me a Message
          </h3>
          <form className="flex flex-col gap-5">
            <input
              type="text"
              placeholder="Your Name"
              className="px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 transition"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 transition resize-none"
            ></textarea>
            <button
              type="submit"
              className="px-6 py-3 bg-purple-500 text-white font-bold rounded-xl shadow-lg hover:bg-purple-600 transform hover:scale-105 transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
 </>
  );
};

export default Contact;