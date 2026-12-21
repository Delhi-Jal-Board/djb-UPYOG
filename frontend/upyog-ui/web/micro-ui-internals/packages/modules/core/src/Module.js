import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Provider } from "react-redux";
import { BrowserRouter as Router } from "react-router-dom";
import { getI18n } from "react-i18next";

import { Body, Loader } from "@djb25/digit-ui-react-components";

import { DigitApp } from "./App";

import SelectOtp from "./pages/citizen/Login/SelectOtp";
import SelectMobileNumber from "./pages/citizen/Login/SelectMobileNumber";
import SelectName from "./pages/citizen/Login/SelectName";

import AcknowledgementCF from "./components/AcknowledgementCF";
import CitizenFeedback from "./components/CitizenFeedback";
import EmployeeDashboard from "./components/EmployeeDashboard";

import getStore from "./redux/store";
import ErrorBoundary from "./components/ErrorBoundaries";

import EDCRAcknowledgement from "./pages/citizen/Home/EDCR/EDCRAcknowledgement";
import CreateAnonymousEDCR from "./pages/citizen/Home/EDCR";

// --------------------------------------------------
// QUERY CLIENT
// --------------------------------------------------

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15 * 60 * 1000,
      gcTime: 50 * 60 * 1000,
      retry: false,
    },
  },
});

// --------------------------------------------------
// DIGIT UI WRAPPER
// --------------------------------------------------

const DigitUIWrapper = ({ stateCode, enabledModules, moduleReducers }) => {
  const { isLoading, data: initData } = Digit.Hooks.useInitStore(stateCode, enabledModules);

  if (isLoading) {
    return <Loader page={true} />;
  }

  if (!initData) {
    return <div style={{ padding: 20, textAlign: "center" }}>Unable to initialize application data.</div>;
  }

  const i18n = getI18n();

  return (
    <Provider store={getStore(initData, moduleReducers(initData))}>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Body>
          <DigitApp
            initData={initData}
            stateCode={stateCode}
            modules={initData?.modules || []}
            appTenants={initData?.tenants || []}
            logoUrl={initData?.stateInfo?.logoUrl || ""}
          />
        </Body>
      </Router>
    </Provider>
  );
};

// --------------------------------------------------
// DIGIT UI
// --------------------------------------------------

export const DigitUI = ({ stateCode, registry, enabledModules, moduleReducers }) => {
  const [privacy, setPrivacy] = useState(Digit.Utils.getPrivacyObject() || {});

  const ComponentProvider = Digit.Contexts.ComponentProvider;
  const PrivacyProvider = Digit.Contexts.PrivacyProvider;

  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary
        goToHome={() => {
          if (window.history.length > 1) {
            window.history.back();
          } else {
            const path = Digit.UserService.getType() === "employee" ? "/digit-ui/employee" : "/digit-ui/citizen";

            window.location.href = path;
          }
        }}
      >
        <ComponentProvider.Provider value={registry}>
          <PrivacyProvider.Provider
            value={{
              privacy: privacy?.[window.location.pathname],

              resetPrivacy: () => {
                Digit.Utils.setPrivacyObject({});
                setPrivacy({});
              },

              getPrivacy: () => {
                const privacyObj = Digit.Utils.getPrivacyObject();
                setPrivacy(privacyObj);
                return privacyObj;
              },

              updatePrivacyDescoped: (_data) => {
                const privacyObj = Digit.Utils.getAllPrivacyObject();

                const newObj = {
                  ...privacyObj,
                  [window.location.pathname]: _data,
                };

                Digit.Utils.setPrivacyObject(newObj);

                setPrivacy(privacyObj?.[window.location.pathname] || {});
              },

              updatePrivacy: (uuid, fieldName) => {
                setPrivacy(Digit.Utils.updatePrivacy(uuid, fieldName) || {});
              },
            }}
          >
            <DigitUIWrapper stateCode={stateCode} enabledModules={enabledModules} moduleReducers={moduleReducers} />
          </PrivacyProvider.Provider>
        </ComponentProvider.Provider>
      </ErrorBoundary>
    </QueryClientProvider>
  );
};

// --------------------------------------------------
// COMPONENT REGISTRATION
// --------------------------------------------------

const componentsToRegister = {
  SelectOtp,
  SelectMobileNumber,
  SelectName,
  AcknowledgementCF,
  CitizenFeedback,
  EmployeeDashboard,
  EDCRAcknowledgement,
  CreateAnonymousEDCR,
};

export const initCoreComponents = () => {
  Object.entries(componentsToRegister).forEach(([key, value]) => {
    Digit.ComponentRegistryService.setComponent(key, value);
  });
};

export { initKeycloak, getKeycloak } from "./auth/keyCloak";

export default DigitUI;
