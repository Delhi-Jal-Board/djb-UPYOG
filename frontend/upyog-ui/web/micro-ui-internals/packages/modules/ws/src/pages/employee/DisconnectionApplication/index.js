import React from "react";
import { useTranslation } from "react-i18next";
import { useLocation, Routes, Route, Navigate } from "react-router-dom";
import { newConfig as newConfigWS } from "../../../config/wsDisconnectionConfig";



const DisconnectionApplication = () => {
  const { t } = useTranslation();

  const location = useLocation();

  // Always use the static config (same as citizen flow) so that locally added
  // routes (k-number, consumer-details) are always registered as <Route>s
  // regardless of what the MDMS server returns.
  let config = [];
  newConfigWS
    .filter((e) => e.head === "NEW_DISCONNECTION")
    .forEach((obj) => {
      config = config.concat(obj.body.filter((a) => !a.hideInEmployee));
    });
  config.indexRoute = "k-number";


  return (
    <Routes>
      {config.map((routeObj, index) => {
        const { component, texts, inputs, key, isSkipEnabled } = routeObj;
        const Component = typeof component === "string" ? Digit.ComponentRegistryService.getComponent(component) : component;
        return (
          <Route path={routeObj.route} key={index} element={<Component config={{ texts, inputs, key, isSkipEnabled }}  t={t} userType={"employee"} />} />
        );
      })}

      <Route path="*" element={<Navigate to={`${config.indexRoute}${location.search}`} replace />} />
    </Routes>
  );
};

export default DisconnectionApplication;
