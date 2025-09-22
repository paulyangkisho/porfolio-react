import React from "react";

function Skills() {
  const technicalSkills = [
    { name: "Java", level: "60%" },
    { name: "HTML", level: "90%" },
    { name: "CSS", level: "80%" },
    { name: "tailwind CSS", level: "70%" },
    { name: "Spring Boot", level: "65%" },
    { name: "MySQL", level: "70%" },
    { name: "JavaScript", level: "70%" },
    { name: "React.js", level: "40%" },
  ];

  const softSkills = ["Problem Solving", "Team Collaboration", "Adaptability", "Communication", "Time Management"];

  return (
    <section id="skills" className="min-h-screen bg-gray-50 py-16 px-6 md:px-20">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">
        Skills
      </h2>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Technical Skills */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">Technical Skills</h3>
          <div className="space-y-5">
            {technicalSkills.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 font-medium">{skill.name}</span>
                  <span className="text-gray-500 text-sm">{skill.level}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-indigo-600 h-3 rounded-full"
                    style={{ width: skill.level }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">Soft Skills</h3>
          <div className="flex flex-wrap gap-3">
            {softSkills.map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-indigo-100 text-indigo-600 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
