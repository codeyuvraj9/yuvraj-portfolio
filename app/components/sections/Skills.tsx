"use client";

import { Code2, Database, Globe, Server, Star } from "lucide-react";
import { SkillCategory } from "../../models/general";

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      id: 1,
      title: "Soft Skills",
      icon: Star,
      skills: ["Leadership", "Ownership", "Team Player", "Communication", "Learning & Sharing"],
    },
    {
      id: 2,
      title: "Languages",
      icon: Code2,
      skills: ["TypeScript", "Java", "C++", "SQL"],
    },
    {
      id: 3,
      title: "Frontend",
      icon: Globe,
      skills: ["Next.js", "Angular", "HTML", "Tailwind CSS", "Material UI"],
    },
    {
      id: 4,
      title: "Backend",
      icon: Server,
      skills: ["Express", "REST APIs", "Spring Boot"],
    },
    {
      id: 5,
      title: "Database",
      icon: Database,
      skills: ["PostgreSQL", "MongoDB"],
    },
  ];

  return (
    <section className="min-h-screen flex justify-center px-8 py-24">
      <div className="max-w-6xl w-full">
        <div className="mb-12 text-center">
          <h2 className="text-5xl font-bold text-white mb-3">Skills & Expertise</h2>
          <p className="text-xl text-zinc-400">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className="
                  glass-card p-6 rounded-2xl border border-white/20
                  transition-all duration-300
                  hover:shadow-xl hover:shadow-white/20
                  hover:-translate-y-1
                  group
                "
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="
                      w-12 h-12 rounded-xl flex items-center justify-center
                      bg-white/10 border border-white/20 backdrop-blur-md
                      transition-all duration-300
                      group-hover:bg-white/20 group-hover:scale-110
                    "
                  >
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="
                        px-3 py-1 rounded-full text-sm
                        bg-white/10 border border-white/20
                        text-zinc-200
                        backdrop-blur-md
                        transition-all duration-300
                        hover:bg-white/20 hover:text-white
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
