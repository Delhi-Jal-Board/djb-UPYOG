import React, { useEffect, useState } from "react";
// import { useTranslation } from "react-i18next";
import { Link, Routes, Route } from "react-router-dom";
import { CollectPayment } from "./payment-collect";
import { SuccessfulPayment, FailedPayment } from "./response";
import { testForm } from "../../hoc/testForm-config";
import { subFormRegistry } from "@djb25/digit-ui-libraries";
import { AppContainer, PrivateRoute, ModuleHeader, ArrowLeft, HomeIcon, LayoutWrapper } from "@djb25/digit-ui-react-components";
import { useTranslation } from "react-i18next";
import IFrameInterface from "./IFrameInterface";

subFormRegistry?.addSubForm("testForm", testForm);

const EmployeePayment = ({ stateCode, cityCode, moduleCode }) => {
  const userType = "employee";
  const currentPath = "/digit-ui/employee/payment";

  const { t } = useTranslation();

  const [link, setLink] = useState(null);

  const commonProps = { stateCode, cityCode, moduleCode, setLink };

  const isFsm = location?.pathname?.includes("fsm") || location?.pathname?.includes("FSM");

  const getDynamicBreadcrumbs = () => {
    const pathname = location.pathname;
    let crumbs = [{ icon: HomeIcon, path: "/digit-ui/employee" }];
    if (pathname.includes("/payment/collect")) {
      crumbs.push({ label: t("PAYMENT_COLLECT_LABEL"), path: "" });
    } else if (pathname.includes("/payment/success")) {
      crumbs.push({ label: t("CS_PAYMENT_SUCCESSFUL"), path: "" });
    } else if (pathname.includes("/payment/failure")) {
      crumbs.push({ label: t("CS_PAYMENT_FAILED"), path: "" });
    } else {
      if (pathname.includes("/fsm/home")) {
        crumbs.push({ label: t("ES_TITLE_FSM"), path: "/digit-ui/employee/fsm/home" });
      } else if (pathname.includes("/fsm/inbox")) {
        crumbs.push({ label: t("ES_TITLE_INBOX"), path: "/digit-ui/employee/fsm/inbox" });
      }
    }
    return crumbs;
  };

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
          breadcrumbs={getDynamicBreadcrumbs()}
        />
        <div className="employee-form">
          <div className="employee-form-content" style={{ width: "100%" }}>
            <Routes>
              <Route
                path="collect/:businessService/:consumerCode/*"
                element={
                  <LayoutWrapper layoutClass="action">
                    <CollectPayment {...commonProps} basePath={currentPath} />
                  </LayoutWrapper>
                }
              />
              <Route
                path="success/:businessService/:receiptNumber/:consumerCode/*"
                element={
                  <LayoutWrapper layoutClass="action">
                    <SuccessfulPayment {...commonProps} />
                  </LayoutWrapper>
                }
              />
              <Route
                path="integration/:moduleName/:pageName"
                element={
                  <LayoutWrapper layoutClass="action">
                    <IFrameInterface {...commonProps} />
                  </LayoutWrapper>
                }
              />
              <Route
                path="failure"
                element={
                  <LayoutWrapper layoutClass="action">
                    <FailedPayment {...commonProps} />
                  </LayoutWrapper>
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    </AppContainer>
  );
};

export default EmployeePayment;
