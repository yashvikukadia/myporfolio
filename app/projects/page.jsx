import React from "react";

const Projects = () => {
  const projects = [
    {
      name: "Portfolio Website",
      description: "My personal portfolio website built with Next.js & Tailwind.",
      link: "#",
    },
    {
      name: "Blog Platform",
      description: "A blog website where users can post and comment, built with React & Node.js.",
      link: "#",
    },
    {
      name: "E-commerce App",
      description: "An online store app using Next.js and PostgreSQL.",
      link: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 px-5 text-center max-w-6xl mx-auto bg-gray-50"
    >
      <h2 className="text-4xl font-extrabold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">
        Featured Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.name}
            className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300"
          >
            <h3 className="text-2xl font-semibold mb-3">{project.name}</h3>
            <p className="mb-6 text-gray-700">{project.description}</p>
            <a
              href={project.link}
              className="px-4 py-2 inline-block text-white bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-bold hover:from-purple-500 hover:to-blue-500 transition"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;