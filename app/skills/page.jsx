import React from "react";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind",
  "Prisma",
  "PostgreSQL",
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 px-5 text-center bg-gray-50"
    >
      <h2 className="text-4xl font-extrabold mb-10 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">
        Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;