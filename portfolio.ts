// Ce fichier rassemble le contenu du site. Les illustrations se trouvent dans public/images.
export const profile = {
  firstName: "Valentin",
  lastName: "Echaniz",
  role: "Développeur web & logiciel",
  location: "France",
  email: "echaniz.valentin@gmail.com",
  github: "https://github.com/EchanizV",
  linkedin: "https://www.linkedin.com/in/valentinechaniz/",
  avatar: "/images/avatar.webp",
  bio: [
    "Je développe des sites web, des applications mobiles et des logiciels de bureau. Ce qui me plaît, c’est de travailler autant sur les détails de l’interface que sur le code qui la fait fonctionner.",
    "Du site d’un fablab à la gestion des activités d’un hôtel, je pars des gestes du quotidien pour concevoir des outils simples à utiliser.",
  ],
};

export const fullName = profile.firstName + " " + profile.lastName;

export type Project = {
  title: string;
  type: string;
  image: string;
  isLogo?: boolean;
  description: string;
  tools: string[];
  url?: string;
  source?: string;
};

export const projects: Project[] = [
  {
    title: "Blue Lagoon",
    type: "Application web",
    image: "/images/blue-lagoon.webp",
    description:
      "Pour aider le personnel d’un hôtel à organiser les activités proposées aux clients, j’ai développé une application de gestion avec CodeIgniter. L’interface web s’appuie sur une base de données MySQL.",
    tools: ["PHP", "CodeIgniter", "MySQL", "HTML", "CSS"],
    source: "https://github.com/EchanizV/bluelagoon_bts",
  },
  {
    title: "Big Data",
    type: "Analyse de données",
    image: "/images/big-data.webp",
    description:
      "J’ai préparé un environnement de travail avec Docker pour analyser des données stockées dans Hive. J’ai utilisé HiveQL pour les interroger, puis Python, Pandas et Matplotlib pour les explorer et les représenter graphiquement.",
    tools: ["Python", "Pandas", "Matplotlib", "HiveQL", "Docker"],
  },
  {
    title: "Restaurant",
    type: "Logiciel de bureau",
    image: "/images/restaurant.webp",
    description:
      "Comment aider une équipe en salle à suivre ses réservations pendant le service ? J’ai conçu un projet de logiciel de réservation pour un restaurant, avec une interface de bureau en JavaFX et une logique métier en Java.",
    tools: ["Java", "JavaFX"],
  },
  {
    title: "Esport Empire",
    type: "Site web",
    image: "/images/empire_esport.png",
    isLogo: true,
    description:
      "J’ai développé un jeu de gestion d'équipe esport, avec une interface en Angular et un back en Node.js.",
    tools: ["Angular", "Nest.js", "PostgreSQL", "Tailwind CSS"],
    url: "https://esport-empire.onrender.com/",
    source: "https://github.com/EchanizV/esport_empire",
  },
  {
    title: "Innofab",
    type: "Refonte web",
    image: "/images/innofab.webp",
    description:
      "À Castres, le fablab Innofab met des outils de fabrication numérique à la disposition du public. En équipe, j’ai participé à la refonte complète de son site, de la structure des pages en PHP aux interactions en JavaScript.",
    tools: ["PHP", "JavaScript", "HTML", "CSS"],
  },
];

export const skills = [
  {
    title: "Front-end",
    tools: ["React", "Next.js", "Vue.js", "HTML", "CSS", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Back-end",
    tools: ["Node.js", "Express", "MongoDB", "PostgreSQL", "SQL", "PHP", "CodeIgniter"],
  },
  { title: "Mobile", tools: ["React Native", "Expo", "React Native Web"] },
  { title: "Bureau", tools: ["C#", "Java", "Python", "JavaFX"] },
  { title: "Big Data", tools: ["Python", "SQL", "Spark", "PySpark", "Pandas", "Hive"] },
  { title: "DevOps et outils", tools: ["Docker", "GitLab CI/CD", "Git", "Figma", "VS Code"] },
];
