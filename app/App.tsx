"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <section className="min-h-screen flex items-center justify-center px-8">
      <div className="max-w-4xl">
        <h2 className="text-4xl md:text-6xl font-bold mb-3 leading-[1.15] bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
          Hi, I'm Yuvraj,
        </h2>
        <h2 className="text-4xl md:text-7xl font-bold mb-3 leading-[1.1] bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
          Software Developer.
        </h2>


        <p className="text-xl text-zinc-400 mb-8 max-w-2xl leading-relaxed">
          Crafting elegant solutions to complex problems. Passionate about building
          scalable applications and delivering exceptional user experiences.
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => router.push("/projects")}
            className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-zinc-200 transition-all flex items-center gap-2 group"
          >
            View My Work
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => router.push("/contact")}
            className="px-6 py-3 bg-zinc-900 text-white rounded-lg font-medium hover:bg-zinc-800 transition-all border border-zinc-800"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
}
