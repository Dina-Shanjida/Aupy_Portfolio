import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

type Page = "home" | "education" | "projects" | "blog" | "connect";

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home = ({ onNavigate }: HomeProps) => {
  return (
    <div className="min-h-screen">
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-900 tracking-tight">
            Hello, I'm{" "}
            <span className="text-neutral-700">Fariha Anjum Aupy</span>
          </h1>

          <p className="text-xl sm:text-2xl text-neutral-600 max-w-2xl mx-auto">
            A passionate developer crafting elegant solutions to complex
            problems
          </p>

          <p className="text-base sm:text-lg text-neutral-500 max-w-xl mx-auto leading-relaxed">
            Welcome to my portfolio. I specialize in building beautiful,
            functional web applications with a focus on user experience and
            clean code. Explore my work and let's connect.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="inline-flex items-center justify-center px-6 py-3 bg-neutral-900 text-white font-medium rounded-md hover:bg-neutral-800 transition-colors group"
              aria-label="View Projects"
            >
              View Projects
              <ArrowRight
                size={18}
                className="ml-2 group-hover:translate-x-1 transition-transform"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("connect")}
              className="inline-flex items-center justify-center px-6 py-3 border border-neutral-300 text-neutral-900 font-medium rounded-md hover:bg-neutral-50 transition-colors"
              aria-label="Get in Touch"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* Clickable cards */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <button
            type="button"
            onClick={() => onNavigate("education")}
            className="w-full text-center p-6 border border-neutral-200 rounded-lg hover:border-neutral-300 hover:shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-300"
            aria-label="Go to Education"
          >
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">
              Education
            </h3>
            <p className="text-neutral-600 text-sm">
              Academic background and certifications that shaped my journey
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="w-full text-center p-6 border border-neutral-200 rounded-lg hover:border-neutral-300 hover:shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-300"
            aria-label="Go to Projects"
          >
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">
              Projects
            </h3>
            <p className="text-neutral-600 text-sm">
              Showcasing my best work and technical expertise
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("blog")}
            className="w-full text-center p-6 border border-neutral-200 rounded-lg hover:border-neutral-300 hover:shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-300"
            aria-label="Go to Blog"
          >
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">
              Blog
            </h3>
            <p className="text-neutral-600 text-sm">
              Thoughts, tutorials, and insights from my experiences
            </p>
          </button>
        </div>
      </section>

      <footer className="border-t border-neutral-200 mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-600 text-sm">
              © 2025 Fariha Anjum Aupy. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/0xAupy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-neutral-900 transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/fariha-anjum-aupy-08a9082a5/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-neutral-900 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:farihaanjumaupy@gmail.com"
                className="text-neutral-600 hover:text-neutral-900 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
