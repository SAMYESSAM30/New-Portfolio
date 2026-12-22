import React from "react";
import { useTranslation } from "react-i18next";
import Reveal from "../motion/Reveal";

const WorksItems = ({ item }) => {
  const { t } = useTranslation();
  return (
    <Reveal
      effect="card"
      className="work__card"
      style={{ viewTransitionName: `project-${item.id}` }}
    >
      <img
        src={item.image}
        alt={t(item.title)}
        className="work__img"
        width={800}
        height={item.imageHeight}
        loading="lazy"
      />
      <h3 className="work__title">{t(item.title)}</h3>
      {item.description && (
        <p className="work__description">{t(item.description)}</p>
      )}
      {item.technologies && (
        <div className="work__technologies">
          {item.technologies.map((tech, index) => (
            <span key={index} className="work__tech-tag">{tech}</span>
          ))}
        </div>
      )}
      {item.href ? (
        <a
          href={item.href}
          className="work__button"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("portfolio.demo")} <i className="bx bx-right-arrow-alt work__button-icon"></i>
        </a>
      ) : (
        <span className="work__unavailable">{t("portfolio.demoUnavailable")}</span>
      )}
    </Reveal>
  );
};

export default WorksItems;
