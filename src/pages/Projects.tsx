import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  category: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: "Crime Alert Web App",
      description:
        "A real-time crime reporting and alerting platform that allows users to report incidents and receive live safety updates based on their location.",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      githubUrl: "https://github.com/0xAupy/Crime-Alert-Web-App",
      category: "Web App",
    },
    {
      title: "Previa Landing Page",
      description:
        "A modern, responsive landing page designed for showcasing products or services with a clean and minimalistic UI.",
      technologies: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/0xAupy/Previa-landing-page",
      category: "Website",
    },
    {
      title: "Rubik's Cube Tracker",
      description:
        "An interactive tool to track Rubik's Cube solving times, analyze performance, and visualize progress over time.",
      technologies: ["React", "TypeScript", "Chart.js"],
      githubUrl: "https://github.com/0xAupy/Rubic-s-Cube-Tracker",
      category: "Tool",
    },
    {
      title: "BMI Calculator",
      description:
        "A simple and intuitive Body Mass Index calculator web app that helps users track and understand their BMI health range.",
      technologies: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/0xAupy/BMI-calculator",
      category: "Web App",
    },
    {
      title: "QR Code Generator",
      description:
        "A lightweight web tool for generating customizable QR codes from any text or URL, with download support.",
      technologies: ["React", "JavaScript", "QR API"],
      githubUrl: "https://github.com/0xAupy/QR-Code-generator",
      category: "Tool",
    },
  ];

  return (
    <div className="min-h-screen py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Projects
          </h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            A collection of my work showcasing my skills and passion for
            development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-neutral-200 hover:border-neutral-300 transition-all hover:shadow-lg group"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <span className="inline-block px-3 py-1 bg-neutral-100 text-neutral-700 text-xs font-medium rounded-full">
                    {project.category}
                  </span>
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:text-neutral-900 transition-colors"
                        aria-label="GitHub repository"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:text-neutral-900 transition-colors"
                        aria-label="Live demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-neutral-900 group-hover:text-neutral-700 transition-colors">
                  {project.title}
                </h3>

                <p className="text-neutral-600 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-neutral-50 text-neutral-600 text-xs rounded border border-neutral-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
