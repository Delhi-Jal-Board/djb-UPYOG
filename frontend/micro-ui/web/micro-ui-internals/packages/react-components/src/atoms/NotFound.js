import React from "react";
import { useHistory } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRightInbox, HomeIcon } from "./svgindex";

const NotFound = () => {
  const history = useHistory();
  const { t } = useTranslation();

  const handleGoBack = () => {
    if (history.length > 1) {
      history.goBack();
    } else {
      history.push("/digit-ui/employee");
    }
  };

  const handleHome = () => {
    history.push("/digit-ui/employee");
  };

  return (
    <div className="djb-not-found">
      <div className="djb-not-found-content">
        {/* Water Illustration */}
        <div className="djb-water-illustration">
          <div className="djb-water-circle">
            <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path
                d="M60 8C60 8 17 65 17 91C17 114.748 36.699 134 60 134C83.301 134 103 114.748 103 91C103 65 60 8 60 8Z"
                fill="url(#waterGradient)"
              />

              <path d="M37 91C37 77 49 59 49 59" stroke="white" strokeWidth="6" strokeLinecap="round" />

              <path d="M36 102C40 113 50 119 61 119" stroke="white" strokeWidth="4" strokeLinecap="round" opacity="0.7" />

              <defs>
                <linearGradient id="waterGradient" x1="17" y1="8" x2="103" y2="134" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#38BDF8" />
                  <stop offset="1" stopColor="#075985" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <span className="djb-water-ripple ripple-one" />
          <span className="djb-water-ripple ripple-two" />
        </div>

        {/* Error Content */}
        <div className="djb-error-code">404</div>

        <div className="djb-error-badge">
          <span className="djb-status-dot" />
          {t("DJB_NOT_FOUND_BADGE")}
        </div>

        <h1>{t("DJB_NOT_FOUND_TITLE")}</h1>

        <p className="djb-error-description">{t("DJB_NOT_FOUND_DESCRIPTION")}</p>

        {/* Actions */}
        <div className="djb-error-actions">
          <button className="djb-home-button" onClick={handleHome}>
            <span aria-hidden="true">
              <HomeIcon />
            </span>
            {t("DJB_NOT_FOUND_HOME")}
          </button>

          <button className="djb-back-button" onClick={handleGoBack}>
            {t("DJB_NOT_FOUND_GO_BACK")}
            <span aria-hidden="true">
              <ArrowRightInbox />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
