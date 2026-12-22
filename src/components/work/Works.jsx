import React, { useState } from "react";
import { flushSync } from "react-dom";
import { useTranslation } from "react-i18next";
import Reveal from "../motion/Reveal";
import { ProjectsData } from "./data";
import WorksItems from "./WorksItems";
const Works = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);

  const projectsNav = [
    { name: "all", key: "portfolio.all" },
    { name: "vanillaJs", key: "portfolio.vanillaJs" },
    { name: "ReactJs", key: "portfolio.reactJs" },
    { name: "NextJs", key: "portfolio.nextJs" },
  ];

  const filter = projectsNav[active].name.toLowerCase();
  const projects = ProjectsData.filter(
    ({ category }) => filter === "all" || category.toLowerCase() === filter
  );

  const handleClick = (index) => {
    const stayStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || stayStill) {
      setActive(index);
      return;
    }
    // The cards that stay glide to their new place
    document.startViewTransition(() => flushSync(() => setActive(index)));
  };

  return (
    <div>
      <Reveal className="work__filter">
        {projectsNav.map((navItem, index) => {
          return (
            <button
              type="button"
              aria-pressed={active === index}
              onClick={() => handleClick(index)}
              key={index}
              className={`${active === index ? "active-work" : ""} work__item`}
              data-filter={navItem.name}
            >
              {t(navItem.key)}
            </button>
          );
        })}
      </Reveal>
      <div className="work__container container grid">
        {projects.map((item) => {
          return <WorksItems item={item} key={item.id} />;
        })}
      </div>
    </div>
  );
};

export default Works;
