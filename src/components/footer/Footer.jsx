import React from "react";
import { useTranslation } from "react-i18next";
import Reveal from "../motion/Reveal";
import SectionLink from "../common/SectionLink";
import "./footer.css";
const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <Reveal className="footer__container container">
        <h1 className="footer__title">Samy</h1>
        <ul className="footer__list">
          <li>
            <SectionLink section="about" className="footer__link">
              {t("footer.about")}
            </SectionLink>
          </li>
          <li>
            <SectionLink section="portfolio" className="footer__link">
              {t("footer.projects")}
            </SectionLink>
          </li>
          <li>
            <SectionLink section="skills" className="footer__link">
              {t("footer.skills")}
            </SectionLink>
          </li>
        </ul>

        <div className="footer__social">
          <a
            href="https://www.linkedin.com/in/samy-essam30/"
            aria-label="LinkedIn"
            className="footer__social-link"
            target="_blank"
            rel="noreferrer"
          >
            <i className="uil uil-linkedin-alt"></i>
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=100008369070405&mibextid=LQQJ4d"
            aria-label="Facebook"
            className="footer__social-link"
            target="_blank"
            rel="noreferrer"
          >
            <i className="uil uil-facebook-f"></i>
          </a>
          <a
            href="https://github.com/SAMYESSAM30"
            aria-label="GitHub"
            className="footer__social-link"
            target="_blank"
            rel="noreferrer"
          >
            <i className="uil uil-github-alt"></i>
          </a>
        </div>

        <span className="footer__copy">
          &#169;{t("footer.copyright")}
        </span>
      </Reveal>
    </footer>
  );
};

export default Footer;
