import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import Reveal from "../motion/Reveal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import { trackFormSubmit } from "../../utils/analytics";

const ContectForm = () => {
  const { t } = useTranslation();
  const form = useRef();

  const sendEmail = (values, { resetForm }) => {
    import("@emailjs/browser")
      .then(({ default: emailjs }) =>
        emailjs.sendForm(
          "service_lqf3yrg",
          "template_7bpw1cc",
          form.current,
          "qExeYcru3nOSuO9Go"
        )
      )
      .then((result) => {
        if (result.status === 200) {
          // تتبع إرسال النموذج بنجاح
          trackFormSubmit("contact_form");
          toast.success(t("contact.form.messageSent"), {
            position: "top-right",
          });
          resetForm();
        }
      })
      .catch((error) => {
        toast.error(t("contact.form.messageFailed"), {
          position: "top-right",
        });
      });
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      project: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required(t("contact.form.nameRequired")),
      email: Yup.string()
        .email(t("contact.form.emailInvalid"))
        .required(t("contact.form.emailRequired")),
      project: Yup.string()
        .min(10, t("contact.form.projectMinLength"))
        .required(t("contact.form.projectRequired")),
    }),
    onSubmit: sendEmail,
  });

  return (
    <div>
      <form ref={form} onSubmit={formik.handleSubmit} className="contact__form">
        <Reveal effect="end" className="contact__form-div">
          <label htmlFor="name" className="contact__form-tag">
            {t("contact.form.name")}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            aria-invalid={Boolean(formik.touched.name && formik.errors.name)}
            aria-describedby="name-error"
            className={`contact__form-input ${
              formik.touched.name && formik.errors.name ? "input-error" : ""
            }`}
            placeholder={t("contact.form.namePlaceholder")}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.name}
          />
        </Reveal>
        {formik.touched.name && formik.errors.name ? (
          <div className="contact__form-error" id="name-error">
            {formik.errors.name}
          </div>
        ) : null}
        <Reveal effect="end" className="contact__form-div">
          <label htmlFor="email" className="contact__form-tag">
            {t("contact.form.mail")}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            aria-invalid={Boolean(formik.touched.email && formik.errors.email)}
            aria-describedby="email-error"
            className={`contact__form-input ${
              formik.touched.email && formik.errors.email ? "input-error" : ""
            }`}
            placeholder={t("contact.form.mailPlaceholder")}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />
        </Reveal>
        {formik.touched.email && formik.errors.email ? (
          <div className="contact__form-error" id="email-error">
            {formik.errors.email}
          </div>
        ) : null}
        <Reveal effect="end" className="contact__form-div contact__form-area">
          <label htmlFor="project" className="contact__form-tag">
            {t("contact.form.project")}
          </label>
          <textarea
            id="project"
            name="project"
            aria-invalid={Boolean(formik.touched.project && formik.errors.project)}
            aria-describedby="project-error"
            cols="30"
            rows="10"
            className={`contact__form-input ${
              formik.touched.project && formik.errors.project
                ? "input-error"
                : ""
            }`}
            placeholder={t("contact.form.projectPlaceholder")}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.project}
          ></textarea>
        </Reveal>
        {formik.touched.project && formik.errors.project ? (
          <div className="contact__form-error" id="project-error">
            {formik.errors.project}
          </div>
        ) : null}
        <Reveal>
          <button type="submit" className="button button--flex">
            {t("contact.form.sendMessage")}
            <svg
              className="button__icon"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M14.2199 21.9352C13.0399 21.9352 11.3699 21.1052 10.0499 17.1352L9.32988 14.9752L7.16988 14.2552C3.20988 12.9352 2.37988 11.2652 2.37988 10.0852C2.37988 8.91525 3.20988 7.23525 7.16988 5.90525L15.6599 3.07525C17.7799 2.36525 19.5499 2.57525 20.6399 3.65525C21.7299 4.73525 21.9399 6.51525 21.2299 8.63525L18.3999 17.1252C17.0699 21.1052 15.3999 21.9352 14.2199 21.9352ZM7.63988 7.33525C4.85988 8.26525 3.86988 9.36525 3.86988 10.0852C3.86988 10.8052 4.85988 11.9052 7.63988 12.8252L10.1599 13.6652C10.3799 13.7352 10.5599 13.9152 10.6299 14.1352L11.4699 16.6552C12.3899 19.4352 13.4999 20.4252 14.2199 20.4252C14.9399 20.4252 16.0399 19.4352 16.9699 16.6552L19.7999 8.16525C20.3099 6.62525 20.2199 5.36525 19.5699 4.71525C18.9199 4.06525 17.6599 3.98525 16.1299 4.49525L7.63988 7.33525Z"
                fill="var(--container-color)"
              ></path>
              <path
                d="M10.11 14.7052C9.92005 14.7052 9.73005 14.6352 9.58005 14.4852C9.29005 14.1952 9.29005 13.7152 9.58005 13.4252L13.16 9.83518C13.45 9.54518 13.93 9.54518 14.22 9.83518C14.51 10.1252 14.51 10.6052 14.22 10.8952L10.64 14.4852C10.5 14.6352 10.3 14.7052 10.11 14.7052Z"
                fill="var(--container-color)"
              ></path>
            </svg>
          </button>
        </Reveal>
      </form>
      <ToastContainer />
    </div>
  );
};

export default ContectForm;
