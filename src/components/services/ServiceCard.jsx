import React, { useId, useRef } from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import Reveal from "../motion/Reveal";

const ITEM_KEYS = ["item1", "item2", "item3", "item4"];

const ServiceCard = ({ name, icon }) => {
  const { t } = useTranslation();
  const dialogRef = useRef(null);
  const titleId = useId();
  const key = `services.${name}`;

  const close = () => dialogRef.current.close();

  // The content fills the dialog, so a click on the dialog itself is the backdrop
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) close();
  };

  return (
    <Reveal effect="card" className="services__content">
      <div>
        <i className={`uil ${icon} services__icon`} aria-hidden="true"></i>
        <h3 className="services__title">{t(`${key}.title`)}</h3>
      </div>
      <button
        type="button"
        className="services__button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current.showModal()}
      >
        {t(`${key}.viewMore`)}
        <i
          className="uil uil-arrow-right services__button-icon"
          aria-hidden="true"
        ></i>
      </button>

      {/* showModal() uses the top layer, so the card's animation can't clip it */}
      <dialog
        ref={dialogRef}
        className="services__modal"
        aria-labelledby={titleId}
        onClick={handleBackdropClick}
      >
        <div className="services__model-content">
          <button
            type="button"
            className="uil uil-times services__modal-close"
            aria-label={t("services.close")}
            onClick={close}
          ></button>
          <h3 id={titleId} className="services__modal-title">
            {t(`${key}.title`)}
          </h3>
          <p className="services__modal-descirtion">{t(`${key}.description`)}</p>
          <ul className="services__modal-services grid">
            {ITEM_KEYS.map((item) => (
              <li className="services__modal-service" key={item}>
                <i
                  className="uil uil-check-circle services__modal-icon"
                  aria-hidden="true"
                ></i>
                <p className="services__modal-info">{t(`${key}.items.${item}`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </Reveal>
  );
};

ServiceCard.propTypes = {
  name: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
};

export default ServiceCard;
