import React from "react";
import { useTranslation } from "react-i18next";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import ServiceCard from "./ServiceCard";
import "./services.css";

const SERVICES = [
  { name: "customWebDesign", icon: "uil-web-grid" },
  { name: "frontendDevelopment", icon: "uil-arrow" },
  { name: "fullStackSolutions", icon: "uil-edit" },
];

const Services = () => {
  const { t } = useTranslation();
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef} className="services section" id="services">
      <h2 className="section__title">{t("services.title")}</h2>
      <span className="section__subtitle">{t("services.subtitle")}</span>
      <div className="services__container container grid">
        {SERVICES.map((service) => (
          <ServiceCard key={service.name} {...service} />
        ))}
      </div>
    </section>
  );
};

export default Services;
