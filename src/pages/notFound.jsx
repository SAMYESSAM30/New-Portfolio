import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import "../App.css";
import "./notFound.css";

function NotFound() {
  const { t } = useTranslation();

  return (
    <>
      <Header />
      <main className="main">
        <section className="not-found container">
          <p className="not-found__code">404</p>
          <h1 className="not-found__title">{t("notFound.title")}</h1>
          <p className="not-found__message">{t("notFound.message")}</p>
          <Link to="/" className="button">
            {t("notFound.backHome")}
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default NotFound;
