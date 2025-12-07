"use client";

import { useRouter, usePathname } from "next/navigation";
import { Home, Briefcase, Code, Mail, Heart } from "lucide-react";
import { NavItem } from "../models/general";
import {
  headerClass,
  navBase,
  navHover,
  btnBase,
  btnSizeBase,
  btnActive,
  btnInactive,
  dotBase,
  dotActive,
  dotInactive,
  iconBase,
  iconActive,
  iconInactive,
} from "./navbarClasses";

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");


export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { id: "skills", label: "Skills", icon: Code, path: "/skills" },
    { id: "projects", label: "Projects", icon: Briefcase, path: "/projects" },
    { id: "home", label: "Home", icon: Home, path: "/" },
    { id: "contact", label: "Contact", icon: Mail, path: "/contact" },
    { id: "endorsements", label: "Endorsements", icon: Heart, path: "/endorsements" },
  ];

  return (
    <header className={cn(headerClass)}>
      <nav className={cn(navBase, navHover)}>
        {navItems.map(({ id, label, path, icon: Icon }) => {
          const isActive = pathname === path;
          return (
            <button
              key={id}
              onClick={() => router.push(path)}
              className={cn(btnBase, btnSizeBase, isActive ? btnActive : btnInactive)}
            >
              {/* Dot state (default) */}
              <span className={cn(dotBase, isActive ? dotActive : dotInactive)} />

              {/* Icon state on hover */}
              <Icon size={18} className={cn(iconBase, isActive ? iconActive : iconInactive)} />

            </button>
          );
        })}
      </nav>
    </header>
  );
}
