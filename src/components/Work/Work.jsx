// src/components/Work/Work.jsx
import React, { useEffect, useState } from "react";

const Work = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://sarvesh-portfolio.gt.tc/wp-json/mobile/v1/projects")
      .then((res) => res.json())
      .then((data) => {
        setProjects(data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
        setLoading(false);
      });
  }, []);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  if (loading) {
    return (
      <section
        id="work"
        className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] text-center text-white"
      >
        <p>Loading Projects...</p>
      </section>
    );
  }

  return (
    <section
      id="work"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans relative"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="p-4">
              <img
                src={project.other_fields?.project_image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {project.title}
              </h3>
              <div
                className="text-gray-500 mb-4 pt-4 line-clamp-3"
                dangerouslySetInnerHTML={{ __html: project.content }}
              />
              <div className="mb-4 flex flex-wrap gap-2">
                {project.other_fields?.techonologies_use?.map((tech, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1"
                  >
                    {tech.image?.url && (
                      <img
                        src={tech.image.url}
                        alt={tech.name}
                        className="w-4 h-4"
                      />
                    )}
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Container */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <div className="bg-gray-900 rounded-2xl shadow-2xl w-full max-w-4xl relative flex flex-col max-h-[95vh] overflow-hidden">
            
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-white text-3xl font-bold hover:text-purple-500"
            >
              &times;
            </button>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
              
              {/* Image */}
              <div className="flex justify-center">
                <img
                  src={selectedProject.other_fields?.project_image}
                  alt={selectedProject.title}
                  className="w-full max-h-[60vh] object-contain rounded-xl shadow-lg"
                />
              </div>

              {/* Title & Content */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {selectedProject.title}
                </h3>
                <div
                  className="text-gray-400 text-sm md:text-base leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: selectedProject.content }}
                />
              </div>

              {/* Technologies */}
              {selectedProject.other_fields?.techonologies_use?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedProject.other_fields.techonologies_use.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-[#251f38] text-xs md:text-sm font-semibold text-purple-500 rounded-full px-3 py-1 flex items-center gap-2"
                    >
                      {tech.image?.url && (
                        <img
                          src={tech.image.url}
                          alt={tech.name}
                          className="w-4 h-4"
                        />
                      )}
                      {tech.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Links */}
              <div className="flex flex-col md:flex-row gap-4 mt-4">
                {selectedProject.other_fields?.github_link_ && (
                  <a
                    href={selectedProject.other_fields.github_link_}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gray-800 hover:bg-purple-800 text-gray-300 px-4 py-2 rounded-xl text-center font-semibold"
                  >
                    View Code
                  </a>
                )}
                {selectedProject.other_fields?.live_link_ && (
                  <a
                    href={selectedProject.other_fields.live_link_}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-purple-600 hover:bg-purple-800 text-white px-4 py-2 rounded-xl text-center font-semibold"
                  >
                    View Live
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Work;
