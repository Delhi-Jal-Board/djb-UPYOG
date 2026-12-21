import React from "react";
import { useTranslation } from "react-i18next";
import { Routes, Route, Navigate, useLocation, generatePath } from "react-router-dom";

const RestorationApplication = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const config = [
    { route: "k-number", component: "WSDisconnectionKNumber", key: "WSDisconnectionKNumber" },
    { route: "consumer-details", component: "WSDisconnectionConsumerDetails", key: "WSDisconnectionConsumerDetails" },
    { route: "new-restoration", component: "WSRestorationForm", key: "WSRestorationForm" },
  ];

  const ComponentFallback = Digit.ComponentRegistryService.getComponent("WSRestorationForm");

  return (
    <Routes>
      {config.map((routeObj) => {
        const { component, texts, inputs, key, isSkipEnabled } = routeObj;
        const Component = Digit.ComponentRegistryService.getComponent(component);

        return (
          <Route
            key={routeObj.key}
            path={routeObj.route}
            element={<Component config={{ texts, inputs, key, isSkipEnabled }} t={t} userType="employee" flow="reconnection" />}
          />
        );
      })}

      <Route path="*" element={<Navigate to="k-number" replace />} />
    </Routes>
  );
};

export default RestorationApplication;
