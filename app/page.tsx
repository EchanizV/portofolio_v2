import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Braces,
  CodeXml,
  Database,
  Mail,
  Monitor,
  PanelsTopLeft,
  Server,
  Smartphone,
  UserRound,
  Wrench,
} from "lucide-react";
import { fullName, profile, skills } from "@/portfolio";
import { HeroArt } from "@/components/art";
import { Header } from "@/components/header";
import { Projects } from "@/components/projects";
import { Contact, Location } from "@/components/contact";

const skillIcons = [PanelsTopLeft, Server, Smartphone, Monitor, Database, Wrench];

export default function Home() {
  return (
    <>
      <a href="#projets" className="skip">
        Aller aux projets
      </a>
      <Header />
      <main>
        <section className="hero" id="accueil" aria-labelledby="intro">
          <div className="sky" />
          <HeroArt />
          <h1 id="intro">
            Salut, moi c’est <span>{profile.firstName}.</span>
          </h1>
          <p>
            {profile.role} <span>basé en {profile.location}.</span>
          </p>
          <div className="hero-actions">
            <a href="#projets" className="button primary">
              Voir mes projets <ArrowDown size={18} strokeWidth={2.2} />
            </a>
            <a href="#contact" className="button glass">
              <Mail size={18} /> Me contacter
            </a>
          </div>
        </section>

        <Projects />

        <section id="a-propos" className="wrap section about" aria-labelledby="about-title">
          <div>
            <h2 id="about-title">
              <span className="title-icon">
                <UserRound />
              </span>
              À propos
            </h2>
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="social">
              <a
                className="text-link"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight size={17} />
              </a>
              <a
                className="text-link"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <Location />
        </section>

        <section id="competences" className="wrap section" aria-labelledby="skills-title">
          <h2 id="skills-title">
            <span className="title-icon">
              <CodeXml />
            </span>
            Mes compétences
          </h2>
          <ul className="skills">
            {skills.map((skill, i) => {
              const Icon = skillIcons[i] ?? Braces;
              return (
                <li key={skill.title}>
                  <span className="skill-icon">
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <div>
                    <h3>{skill.title}</h3>
                    <p>
                      {skill.tools.map((tool) => tool.replaceAll(" ", "\u00a0")).join("\u00a0· ")}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
        <Contact />
      </main>
      <footer className="wrap">
        <span>
          © {new Date().getFullYear()} {fullName}
        </span>
        <a href="#accueil">
          Haut de page <ArrowUp size={15} />
        </a>
      </footer>
    </>
  );
}
