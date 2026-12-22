import React from "react";

const Social = () => {
  return (
    <div className="home__social">
      <a
        href="https://www.linkedin.com/in/samy-essam30/"
        aria-label="LinkedIn"
        className="home__social-icon"
        target="_blank"
        rel="noreferrer"
      >
        <i className="uil uil-linkedin-alt"></i>
      </a>
      <a
        href="https://www.facebook.com/profile.php?id=100008369070405&mibextid=LQQJ4d"
        aria-label="Facebook"
        className="home__social-icon"
        target="_blank"
        rel="noreferrer"
      >
        <i className="uil uil-facebook-f"></i>
      </a>
      <a
        href="https://github.com/SAMYESSAM30"
        aria-label="GitHub"
        className="home__social-icon"
        target="_blank"
        rel="noreferrer"
      >
        <i className="uil uil-github-alt"></i>
      </a>
    </div>
  );
};

export default Social;
