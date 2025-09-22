import React from "react";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-20 bg-white py-16"
    >
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
        About Me
      </h2>

      {/* Content */}
      <div className="max-w-4xl text-center space-y-6">
        <p className="text-lg text-gray-600">
          I’m <span className="font-semibold">Paul Yangkisho</span>, a passionate{" "}
          <span className="text-indigo-600 font-semibold">Java Backend Developer</span> 
          with experience in building scalable and efficient web applications.  
          I enjoy solving complex problems, optimizing performance, and bringing ideas to life through code.
        </p>

        <p className="text-lg text-gray-600">
          My core expertise includes **Java, Spring Boot, REST APIs, and MySQL**.  
          I also explore modern tools and cloud technologies to deliver better solutions.
        </p>

        {/* Resume Button */}
        <a
          href="src/assets/Resume.pdf" // place your resume inside the public folder
          download="Resume.pdf"
          className="inline-block px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg shadow hover:bg-indigo-700 transition"
        >
          📄 Download Resume
        </a>
      </div>
    </section>
  );
}

export default About;
