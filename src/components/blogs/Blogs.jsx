import React from "react";
import { useTranslation } from "react-i18next";
import SectionHeading from "../motion/SectionHeading";
import "./blogs.css";
import BlogList from "./BlogList";

const Blogs = () => {
  const { t } = useTranslation();

  return (
    <section className="blogs section" id="blogs">
      <SectionHeading title={t("blogs.title")} subtitle={t("blogs.subtitle")} />
      <BlogList />
    </section>
  );
};

export default Blogs;

