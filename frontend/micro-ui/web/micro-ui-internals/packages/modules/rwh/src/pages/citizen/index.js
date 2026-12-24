import { AppContainer, PrivateRoute, ModuleHeader, ArrowLeft, HomeIcon } from "@djb25/digit-ui-react-components";
import React from "react";
import { useTranslation } from "react-i18next";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./Home";
import RwhCreateformComponent from "../../pageComponents/RwhCreateform";

const CitizenApp = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { path } = Digit.Hooks.useModuleBasePath();

  sessionStorage.removeItem("revalidateddone");

  const getBreadcrumbLabel = () => {
    const pathname = location.pathname;
    if (pathname.includes("/create-rwh")) return "RWH_CREATE";
    return "RWH_HOME";
  };

  const breadcrumbs = [{ icon: HomeIcon, path: "/digit-ui/citizen" }, { label: t(getBreadcrumbLabel()) }];

  return (
    <AppContainer>
      <div className="ground-container employee-app-container form-container">
        <ModuleHeader
          leftContent={
            <React.Fragment>
              <ArrowLeft className="icon" />
              {t("CS_COMMON_BACK")}
            </React.Fragment>
          }
          onLeftClick={() => window.history.back()}
          breadcrumbs={breadcrumbs}
        />

        <Routes>
          <Route
            index
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />
          <Route
            path="create-rwh/*"
            element={
              <PrivateRoute>
                <RwhCreateformComponent />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </AppContainer>
  );
};

export default CitizenApp;
