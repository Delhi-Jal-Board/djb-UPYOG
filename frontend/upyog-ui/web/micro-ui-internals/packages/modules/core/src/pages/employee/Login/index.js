import React from "react";
import { useTranslation } from "react-i18next";
// import { AppContainer } from "@djb25/digit-ui-react-components";
import { Route, Routes } from "react-router-dom";
import { loginConfig } from "./config";
import LoginComponent from "./login";

const EmployeeLogin = () => {
  const { t } = useTranslation();

  const loginParams = loginConfig.map(
    (step) => {
      const texts = {};
      for (const key in step.texts) {
        texts[key] = t(step.texts[key]);
      }
      return { ...step, texts };
    },
    [loginConfig],
  );

  return (
    <Routes>
      <Route path="*" element={<LoginComponent config={loginParams[0]} t={t} />} />
    </Routes>
  );
};

export default EmployeeLogin;
