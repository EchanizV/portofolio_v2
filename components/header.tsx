"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { fullName } from "@/portfolio";

const links = [
  ["accueil", "Accueil"],
  ["projets", "Projets"],
  ["a-propos", "À propos"],
  ["competences", "Compétences"],
  ["contact", "Contact"],
];

export function Header() {
  const [active, setActive] = useState("accueil");
  const [expanded, setExpanded] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)!);
    function followScroll() {
      const current = sections.filter((el) => el.getBoundingClientRect().top <= 148).at(-1);
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
      setActive(atEnd ? "contact" : (current?.id ?? "accueil"));
    }
    const observer = new ResizeObserver(followScroll);
    observer.observe(document.body);
    window.addEventListener("scroll", followScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", followScroll);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setExpanded(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setExpanded(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Le thème reste actif même sans stockage local. */
    }
  }

  return (
    <header className="topbar wrap" ref={header}>
      <a className="brand" href="#accueil" onClick={() => setExpanded(false)}>
        <Image src="/icon.svg" width={41} height={30} alt="" unoptimized />
        {fullName}
      </a>
      <div className="nav-actions">
        <button type="button" className="round theme" onClick={toggleTheme}>
          <span className="show-light">
            <Moon size={20} />
            <span className="sr-only">Activer le thème sombre</span>
          </span>
          <span className="show-dark">
            <Sun size={21} />
            <span className="sr-only">Activer le thème clair</span>
          </span>
        </button>
        <a
          className="button primary contact-link"
          href="#contact"
          onClick={() => setExpanded(false)}
        >
          Contact <ArrowUpRight size={17} strokeWidth={2.2} />
        </a>
        <button
          className="round mobile-menu"
          type="button"
          ref={menuButton}
          aria-expanded={expanded}
          aria-controls="sections"
          aria-label={expanded ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <nav id="sections" className={expanded ? "expanded" : ""} aria-label="Navigation principale">
        {links.map(([id, name]) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
            onClick={() => setExpanded(false)}
          >
            {name}
          </a>
        ))}
      </nav>
    </header>
  );
}
