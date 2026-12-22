import React from "react";
import { useTranslation } from "react-i18next";
import SectionHeading from "../motion/SectionHeading";
import ServiceCard from "./ServiceCard";
import "./services.css";

const SERVICES = [
  { name: "customWebDesign", icon: "uil-web-grid" },
  { name: "frontendDevelopment", icon: "uil-arrow" },
  { name: "fullStackSolutions", icon: "uil-edit" },
];

const Services = () => {
  const { t } = useTranslation();

  return (
    <section className="services section" id="services">
      <SectionHeading title={t("services.title")} subtitle={t("services.subtitle")} />
      <div className="services__container container grid">
        {SERVICES.map((service) => (
          <ServiceCard key={service.name} {...service} />
        ))}
      </div>
    </section>
  );
};

export default Services;
