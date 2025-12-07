"use client";

import { ExternalLink, Github } from "lucide-react";
import { Project } from "@/app/models/general";

export default function Projects() {
  const projects: Project[] = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      github: "https://github.com",
      live: "https://example.com",
      image:
        "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      title: "AI Content Generator",
      description:
        "An intelligent content generation tool powered by machine learning models for creating marketing copy and blog posts.",
      tags: ["Python", "FastAPI", "OpenAI", "React"],
      github: "https://github.com",
      live: "https://example.com",
      image:
        "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative project management tool with real-time updates, file sharing, and team communication features.",
      tags: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
      github: "https://github.com",
      live: "https://example.com",
      image:
        "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      title: "Analytics Dashboard",
      description:
        "A comprehensive analytics platform with interactive charts, real-time data visualization, and custom reporting.",
      tags: ["Vue.js", "D3.js", "Node.js", "MongoDB"],
      github: "https://github.com",
      live: "https://example.com",
      image:
        "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-8 py-24">
      <div className="max-w-6xl w-full">
        <div className="mb-12 text-center">
          <h2 className="text-5xl font-bold text-white mb-3">Featured Projects</h2>
          <p className="text-xl text-zinc-400">
            A showcase of my recent work and contributions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="
                glass-card rounded-2xl overflow-hidden border border-white/20
                transition-all duration-300
                hover:shadow-xl hover:shadow-white/20 hover:-translate-y-1
                group
              "
            >
              <div className="relative h-48 overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-zinc-300 text-sm mb-4 line-clamp-2">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        px-3 py-1 rounded-full text-xs text-zinc-200
                        bg-white/10 backdrop-blur-md border border-white/20
                        hover:bg-white/20 hover:text-white transition-all
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors text-sm"
                  >
                    <Github size={16} /> Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors text-sm"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
