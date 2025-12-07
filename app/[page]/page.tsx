"use client";

import { useParams } from "next/navigation";

import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Contact from "../components/sections/Contact";
import Endorsements from "../components/sections/Endorsements";

export default function DynamicPage() {
  const { page } = useParams();

  switch (page) {
    case "skills":
      return <Skills />;
    case "projects":
      return <Projects />;
    case "contact":
      return <Contact />;
    case "endorsements":
      return <Endorsements />;
    default:
      return <h1 className="text-white p-10">404 | Page Not Found</h1>;
  }
}
