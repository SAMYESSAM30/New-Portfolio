import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import "./footer.css";
const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="footer__container container">
        <h1 className="footer__title">Samy</h1>
        <ul className="footer__list">
          <li>
            <Link to="/#about" className="footer__link">
              {t("footer.about")}
            </Link>
          </li>
          <li>
            <Link to="/#portfolio" className="footer__link">
              {t("footer.projects")}
            </Link>
          </li>
          <li>
            <Link to="/#skills" className="footer__link">
              {t("footer.skills")}
            </Link>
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
      </div>
    </footer>
  );
};

export default Footer;
