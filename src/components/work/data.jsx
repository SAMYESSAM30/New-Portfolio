import ZeroDryTime from "../../assets/ZeroDryTime.webp";
import E2ECounty from "../../assets/E2ECounty.webp";
import B2E from "../../assets/B2E.webp";
import B2C from "../../assets/B2C.webp";
import Hakahana from "../../assets/Hakahana.webp";
import syntrumsolutions from "../../assets/syntrumsolutins.webp";
import Rega from "../../assets/rega.webp";
import Corsqool from "../../assets/corsqool.webp";
export const ProjectsData = [
  {
    id: 7,
    image: Rega,
    imageHeight: 392, // at 800px wide
    title: "portfolio.projects.generalAuthority",
    category: "NextJs",
    href: "https://eservicesredp.rega.gov.sa",
    description: "portfolio.descriptions.generalAuthority",
    technologies: ["Next.js", "TypeScript", "Redux Toolkit", "DGA UI"],
  },
  {
    id: 1,
    image: ZeroDryTime,
    imageHeight: 441, // at 800px wide
    title: "portfolio.projects.zeroDryTime",
    category: "ReactJs",
    href: "https://zerodrytime.com/",
    description: "portfolio.descriptions.zeroDryTime",
    technologies: ["React", "Redux Toolkit"],
  },
  {
    id: 2,
    image: syntrumsolutions,
    imageHeight: 439, // at 800px wide
    title: "portfolio.projects.syntrumSolutions",
    category: "ReactJs",
    href: "https://syntrumsolutions.com/",
    description: "portfolio.descriptions.syntrumSolutions",
    technologies: ["React", "MUI"],
  },
  {
    id: 3,
    image: E2ECounty,
    imageHeight: 399, // at 800px wide
    title: "portfolio.projects.e2eCounty",
    category: "NextJs",
    href: "https://e2ecounty.com/",
    description: "portfolio.descriptions.e2eCounty",
    technologies: ["Next.js", "React", "TypeScript", "SSR"],
  },
  {
    id: 4,
    image: B2E,
    imageHeight: 395, // at 800px wide
    title: "portfolio.projects.travwareB2E",
    category: "NextJs",
    href: null, // b2e.travware.com is no longer online (404)
    description: "portfolio.descriptions.travwareB2E",
    technologies: ["Next.js", "React", "TypeScript", "Jest"],
  },
  {
    id: 5,
    image: B2C,
    imageHeight: 395, // at 800px wide
    title: "portfolio.projects.travwareB2C",
    category: "NextJs",
    href: "https://dartstravelers.com/",
    description: "portfolio.descriptions.travwareB2C",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 6,
    image: Hakahana,
    imageHeight: 400, // at 800px wide
    title: "portfolio.projects.hakahanaWebsite",
    category: "vanillaJs",
    href: "https://samyessam30.github.io/Hakahana/",
    description: "portfolio.descriptions.hakahanaWebsite",
    technologies: ["JavaScript", "Bootstrap", "HTML5", "CSS3"],
  },
  {
    id: 8,
    image: Corsqool,
    imageHeight: 523, // at 800px wide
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
