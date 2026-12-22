import React from "react";
import { ArrowLeft, ArrowLeftWhite } from "./svgindex";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const BackButton = ({
  style,
  isSuccessScreen,
  isCommonPTPropertyScreen,
  getBackPageNumber,
  className = "",
  variant = "black",
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleBack = () => {
    if (isSuccessScreen || isCommonPTPropertyScreen) {
      return;
    }

    const currentUrl = window.location.href;

    if (
      currentUrl.includes("/citizen/fsm/new-application/street")
    ) {
      window.history.go(
        typeof getBackPageNumber === "function"
          ? getBackPageNumber()
          : -1
      );
      return;
    }

    navigate(-1);

    if (
      currentUrl.includes(
        "/citizen/pt/property/new-application/property-type"
      )
    ) {
      sessionStorage.setItem("docReqScreenByBack", true);
    }
  };

  return (
    <div
      className={`back-btn2 ${className}`}
      style={style || {}}
      onClick={handleBack}
    >
      {variant === "black" ? (
        <React.Fragment>
          <ArrowLeft />
          <p>{t("CS_COMMON_BACK")}</p>
        </React.Fragment>
      ) : (
        <ArrowLeftWhite />
      )}
    </div>
  );
};

export default BackButton;