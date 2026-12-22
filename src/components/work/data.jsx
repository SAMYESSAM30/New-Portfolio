import ZeroDryTime from "../../assets/ZeroDryTime.png";
import E2ECounty from "../../assets/E2ECounty.png";
import B2E from "../../assets/B2E.png";
import B2C from "../../assets/B2C.png";
import Hakahana from "../../assets/Hakahana.png";
import syntrumsolutions from "../../assets/syntrumsolutins.png";
import Rega from "../../assets/rega.png";
import Corsqool from "../../assets/corsqool.png";
export const ProjectsData = [
  {
    id: 7,
    image: Rega,
    title: "portfolio.projects.generalAuthority",
    category: "NextJs",
    href: "https://eservicesredp.rega.gov.sa",
    description: "portfolio.descriptions.generalAuthority",
    technologies: ["Next.js", "TypeScript", "Redux Toolkit", "DGA UI"],
  },
  {
    id: 1,
    image: ZeroDryTime,
    title: "portfolio.projects.zeroDryTime",
    category: "ReactJs",
    href: "https://zerodrytime.com/",
    description: "portfolio.descriptions.zeroDryTime",
    technologies: ["React", "Redux Toolkit"],
  },
  {
    id: 2,
    image: syntrumsolutions,
    title: "portfolio.projects.syntrumSolutions",
    category: "ReactJs",
    href: "https://syntrumsolutions.com/",
    description: "portfolio.descriptions.syntrumSolutions",
    technologies: ["React", "MUI"],
  },
  {
    id: 3,
    image: E2ECounty,
    title: "portfolio.projects.e2eCounty",
    category: "NextJs",
    href: "https://e2ecounty.com/",
    description: "portfolio.descriptions.e2eCounty",
    technologies: ["Next.js", "React", "TypeScript", "SSR"],
  },
  {
    id: 4,
    image: B2E,
    title: "portfolio.projects.travwareB2E",
    category: "NextJs",
    href: null, // b2e.travware.com is no longer online (404)
    description: "portfolio.descriptions.travwareB2E",
    technologies: ["Next.js", "React", "TypeScript", "Jest"],
  },
  {
    id: 5,
    image: B2C,
    title: "portfolio.projects.travwareB2C",
    category: "NextJs",
    href: "https://dartstravelers.com/",
    description: "portfolio.descriptions.travwareB2C",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 6,
    image: Hakahana,
    title: "portfolio.projects.hakahanaWebsite",
    category: "vanillaJs",
    href: "https://samyessam30.github.io/Hakahana/",
    description: "portfolio.descriptions.hakahanaWebsite",
    technologies: ["JavaScript", "Bootstrap", "HTML5", "CSS3"],
  },
  {
    id: 8,
    image: Corsqool,
    title: "portfolio.projects.corsqool",
    category: "vanillaJs",
    href: "https://www.cosqool.com/",
    description: "portfolio.descriptions.corsqool",
    technologies: ["JavaScript", "HTML5", "CSS3", "Python Backend"],
  },
];
export const projectsNav = [
  { name: "all" },
  { name: "vanillaJs" },
  { name: "ReactJs" },
  { name: "NextJs" },
];
