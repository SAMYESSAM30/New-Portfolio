import React from "react";
import { useTranslation } from "react-i18next";
import Reveal from "../motion/Reveal";

const Frontend = () => {
  const { t } = useTranslation();
  return (
    <Reveal effect="card" className="skills__content">
      <h3 className="skills__title">{t("skills.frontendDeveloper")}</h3>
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

export default Frontend;
const Data1 = [
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "HTML",
    level: "Basic",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "CSS",
    level: "Advanced",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "Bootstrap",
    level: "Intermediate",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "Tailwind CSS",
    level: "Intermediate",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "MUI",
    level: "Intermediate",
  },
];
const Data2 = [
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "JavaScript",
    level: "Intermediate",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "React",
    level: "Intermediate",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "React Native",
    level: "Intermediate",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "Next.js",
    level: "Intermediate",
  },
  {
    icon: <i className="bx bx-badge-check"></i>,
    dataName: "Redux",
    level: "Intermediate",
  },
];
