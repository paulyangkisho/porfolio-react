import React from "react";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 bg-gray-50"
    >
      {/* Left Content */}
      <div className="text-center md:text-left space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
          Hi, I'm <span className="text-indigo-600">Paul Yangkisho</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-md">
          A passionate <span className="font-semibold">Java Backend Developer</span>  
          creating scalable applications and clean solutions.
        </p>
        <div className="space-x-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Right Image */}
      <div className="mt-10 md:mt-0">
        <img
          src="/src/assets/image.JPG"
          alt="Hero"
          className=" shadow-lg border-4 border-indigo-600 w-50 md:w-70"
        />
      </div>
    </section>
  );
}

export default Home;





