import React from "react";
import { useTranslation } from "react-i18next";
import Reveal from "../motion/Reveal"; 

export const Backend = () => {
  const { t } = useTranslation();
  return (
    <Reveal effect="card" className="skills__content">
      <h3 className="skills__title">{t("skills.backendDeveloper")}</h3>
      <div className="skills__box">
        <div className="skills__group">
          {Data1.map((item, index) => {
            return (
              <div className="skills__data" style={{ "--row": index }} key={index}>
                {item.icon}
                <div className="skills__names">
                  <h3 className="skills__name">
                    <bdi>{item.dataName}</bdi>
                    <span className="skills__level">{t(`skills.levels.${item.level}`)}</span>
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        <div className="skills__group">
          {Data2.map((item, index) => {
            return (
              <div className="skills__data" style={{ "--row": index }} key={index}>
                {item.icon}
                <div className="skills__names">
                  <h3 className="skills__name">
                    <bdi>{item.dataName}</bdi>
                    <span className="skills__level">{t(`skills.levels.${item.level}`)}</span>
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
};
const Data1 = [
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "C#",
    level: "Basic",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: ".NET",
    level: "Basic",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "Node.js",
    level: "Basic",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "Express.js",
    level: "Basic",
  },
];
const Data2 = [
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "SQL",
    level: "Basic",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "MySQL",
    level: "Intermediate",
  },

  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "MongoDB",
    level: "Basic",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "Firebase",
    level: "Intermediate",
  },
];
