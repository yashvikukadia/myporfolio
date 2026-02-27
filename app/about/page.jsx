import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 px-5 max-w-3xl mx-auto bg-white rounded-xl shadow-lg text-center"
    >
      <h2 className="text-4xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">
        About Me
      </h2>
      <p className="text-lg text-gray-700 leading-relaxed">
        I’m a web developer passionate about building <span className="font-semibold text-blue-500">clean and modern web apps</span>. 
        I love learning new technologies and solving real-world problems.
      </p>
    </section>
  );
};

export default About;