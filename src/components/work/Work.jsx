import React from "react";
import { useTranslation } from "react-i18next";
import SectionHeading from "../motion/SectionHeading";
import "./work.css";
import Works from "./Works";
const Work = () => {
  const { t } = useTranslation();

  return (
    <section className="work section" id="portfolio">
      <SectionHeading title={t("portfolio.title")} subtitle={t("portfolio.subtitle")} />
      <Works />
    </section>
  );
};

export default Work;
