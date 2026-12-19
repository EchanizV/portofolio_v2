"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, LayoutGrid, List, X } from "lucide-react";
import Image from "next/image";
import { projects } from "@/portfolio";
import { GRID_LIMIT, ProjectCarousel } from "./project-carousel";
import { FolderIcon } from "./art";

export function Projects() {
  const [list, setList] = useState(false);
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const project = projects[index];

  function openProject(i: number) {
    setIndex(i);
    modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
  }

  function changeProject(step: number) {
    setIndex((i) => (i + step + projects.length) % projects.length);
    modal.current?.scrollTo(0, 0);
  }

  if (!project) {
    return (
      <section id="projets" className="wrap section">
        <h2>
          <FolderIcon />
          Mes projets
        </h2>
        <p>Les projets seront bientôt disponibles.</p>
      </section>
    );
  }

  const cards = projects.map((entry, i) => (
    <li key={entry.title}>
      <button
        type="button"
        className="project-card"
        aria-haspopup="dialog"
        onClick={() => openProject(i)}
      >
        <span className="project-cover">
          <Image
            src={entry.image}
            data-logo={entry.isLogo}
            alt=""
            width={764}
            height={508}
            unoptimized
          />
        </span>
        <span className="project-text">
          <strong>{entry.title}</strong>
          <span>{entry.type}</span>
        </span>
        {list && <span className="list-tools">{entry.tools.join(" · ")}</span>}
        <span className="round open-icon">
          <ArrowUpRight size={18} />
        </span>
      </button>
    </li>
  ));

  return (
    <section id="projets" className="wrap section" aria-labelledby="projects-heading">
      <div className="section-head">
        <h2 id="projects-heading">
          <FolderIcon />
          Mes projets
        </h2>
        <div className="view-options" role="group" aria-label="Affichage des projets">
          <button
            type="button"
            aria-label="Grille"
            title="Grille"
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <LayoutGrid size={18} strokeWidth={2.25} />
          </button>
          <button
            type="button"
            aria-label="Liste"
            title="Liste"
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <List size={20} strokeWidth={2.2} />
          </button>
        </div>
      </div>
      {!list && projects.length > GRID_LIMIT ? (
        <ProjectCarousel>{cards}</ProjectCarousel>
      ) : (
        <ul className={"project-cards " + (list ? "list" : "grid")}>{cards}</ul>
      )}
      <dialog
        className="project-modal"
        ref={modal}
        aria-labelledby="project-name"
        onClick={(event) => {
          if (event.target === event.currentTarget) modal.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") changeProject(1);
          if (event.key === "ArrowLeft") changeProject(-1);
        }}
      >
        <div className="modal-body">
          <button
            className="round close"
            aria-label="Fermer la fiche"
            type="button"
            onClick={() => modal.current?.close()}
          >
            <X size={20} />
          </button>
          <Image
            className="modal-image"
            src={project.image}
            data-logo={project.isLogo}
            alt=""
            width={764}
            height={508}
            unoptimized
          />
          <div className="modal-content" aria-live="polite">
            <span className="project-category">{project.type}</span>
            <h2 id="project-name">{project.title}</h2>
            <p>{project.description}</p>
            <ul className="project-tools" aria-label="Technologies">
              {project.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            {(project.url || project.source) && (
              <div className="project-links">
                {project.url && (
                  <a
                    className="button primary"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Voir le site <ArrowUpRight size={17} />
                  </a>
                )}
                {project.source && (
                  <a
                    className="text-link"
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Voir le code sur GitHub <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            )}
          </div>
          <div className="controls">
            <button onClick={() => changeProject(-1)} type="button">
              <ChevronLeft size={17} />
              Précédent
            </button>
            <span>
              {index + 1} / {projects.length}
            </span>
            <button onClick={() => changeProject(1)} type="button">
              Suivant
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
