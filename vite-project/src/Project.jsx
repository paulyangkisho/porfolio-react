import React from "react";

function Project() {
  // Sample project data (replace with yours)
  const projectList = [
    {
      id: 1,
      type: "Frontend",
      title: "Project Website",
      description: "A personal portfolio built using HTML, CSS, and JavaScript.",
      tech: ["HTML", "CSS", "JavaScript"],
      image: "src/assets/project.png",
      github: "https://github.com/paulyangkisho/project-for-woman-fashion.git",
      demo: "#"
    },
    {
       id: 2,
      type: "Frontend",
      title: "E-commerce UI",
      description: "Responsive frontend for an e-commerce store with product listing.",
      tech: ["React", "TailwindCSS"],
      image: "src/assets/image00.jpg",
      github: "https://github.com/paulyangkisho/car-project",
      demo: "#"
    },
    {
     id: 3,
      type: "Backend",
      title: "Banking Application (Core Java)",
      description: "A simple console-based banking system to handle account creation, deposits, and withdrawals using pure Java.",
      tech: ["Java"],
      image: "src/assets/image01.jpg",
      github: "https://github.com/yourusername/java-banking-app",
      demo: "#"
    },
  ];

  return (
    <section id="projects" className="min-h-screen bg-gray-50 py-16 px-6 md:px-20">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">
        My Projects
      </h2>

      {/* Grid of Projects */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projectList.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            {/* Image */}
            <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />

            {/* Content */}
            <div className="p-6 space-y-3">
              <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
              <p className="text-gray-600 text-sm">{project.description}</p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-indigo-100 text-indigo-600 text-xs rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex space-x-4 pt-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-900 transition"
                >
                  GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Project;
