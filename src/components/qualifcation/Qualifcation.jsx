import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Reveal from "../motion/Reveal";
import SectionHeading from "../motion/SectionHeading";
import "./qualifcation.css";
// Translation keys under "qualification", newest first
const EDUCATION = ["internship", "bachelor"];
const EXPERIENCE = [
  "seniorFrontendDeveloperNHC",
  "seniorFrontendDeveloperZeem",
  "frontendDeveloperUpwork",
  "frontendDeveloperCustomMind",
  "frontendDeveloperE2E",
  "frontendDeveloperSyntrum",
  "netDeveloper",
];

const Timeline = ({ items, firstSide, active }) => {
  const { t } = useTranslation();

  return (
    <div
      className={`qualifcation__content ${
        active ? "qualifcation__content-active" : ""
      }`}
    >
      {items.map((item, index) => {
        const side = (index % 2 === 0) === (firstSide === "start") ? "start" : "end";
        return (
          <div className={`qualifcation__data qualifcation__data--${side}`} key={item}>
            <Reveal effect="still" className="qualifcation__track">
              <span className="qualifcation__rounder"></span>
              <span className="qualifcation__line"></span>
            </Reveal>
            <Reveal effect={side} className="qualifcation__entry">
              <h3 className="qualifcation__title">{t(`qualification.${item}`)}</h3>
              <span className="qualifcation__subtitle">
                {t(`qualification.${item}Location`)}
              </span>
              <div className="qualifcation__calender">
                <i className="uil uil-calendar-alt" aria-hidden="true"></i>
                <span>{t(`qualification.${item}Date`)}</span>
              </div>
            </Reveal>
          </div>
        );
      })}
    </div>
  );
};

export const Qualifcation = () => {
  const { t } = useTranslation();
  const [toggleState, setToggleState] = useState(1);

  const toggleTop = (index) => {
    setToggleState(index);
  };

  return (
    <section className="qualifcation section" id="qualifcation">
      <SectionHeading title={t("qualification.title")} subtitle={t("qualification.subtitle")} />

      <div className="qualifcation__container container">
        <Reveal className="qualifcation__tabs">
          <button
            type="button"
            aria-pressed={toggleState === 1}
            className={
              toggleState === 1
                ? "qualifcation__button qualifcation__active button--flex"
                : "qualifcation__button button--flex"
            }
            onClick={() => toggleTop(1)}
          >
            <i className="uil uil-graduation-cap qualifcation__icon"></i>
            {t("qualification.education")}
          </button>

          <button
            type="button"
            aria-pressed={toggleState === 2}
            className={
              toggleState === 2
                ? "qualifcation__button qualifcation__active button--flex"
                : "qualifcation__button button--flex"
            }
            onClick={() => toggleTop(2)}
          >
            <i className="uil uil-briefcase-alt qualifcation__icon"></i>
            {t("qualification.experience")}
          </button>
        </Reveal>
        <div className="qualifcation__sections">
          <Timeline items={EDUCATION} firstSide="start" active={toggleState === 1} />
          <Timeline items={EXPERIENCE} firstSide="end" active={toggleState === 2} />
        </div>
      </div>
    </section>
  );
};
