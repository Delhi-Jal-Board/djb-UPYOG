import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import {
  PrivateRoute,
  ModuleHeader,
  ArrowLeft,
  AppContainer,
  HomeIcon,
} from "@djb25/digit-ui-react-components";

import { MyBills } from "./bills";
import { SelectPaymentType } from "./payment-type/index";
import { SuccessfulPayment, FailedPayment } from "./response";
import { useTranslation } from "react-i18next";

const CitizenPayment = ({ stateCode, cityCode, moduleCode }) => {
  const location = useLocation();
  const { state: routerState, pathname } = location;

  const currentPath = "/digit-ui/citizen/payment";
  const commonProps = { stateCode, cityCode, moduleCode };
  const { t } = useTranslation();

  const isMobile = window.Digit.Utils.browser.isMobile();

  const crumbs = [
    {
      path: "/digit-ui/citizen",
      show: true,
      style: isMobile ? { width: "20%" } : {},
      icon: HomeIcon,
    },
    {
      path: "/digit-ui/citizen/payment/my-bills",
      label: t("CS_PAYMENT_BILL_DETAILS"),
      show:
        pathname.includes("/my-bills") ||
        pathname.includes("/billDetails") ||
        pathname.includes("/collect") ||
        pathname.includes("/success") ||
        pathname.includes("/failure"),
    },
    {
      path: pathname,
      label: t("PAYMENT_CS_HEADER"),
      show:
        pathname.includes("/billDetails") ||
        pathname.includes("/collect") ||
        pathname.includes("/success") ||
        pathname.includes("/failure"),
    },
    {
      path: pathname,
      label: t("CS_TITLE_PAYMENT_SUCCESS"),
      show: pathname.includes("/success"),
    },
    {
      path: pathname,
      label: t("CS_TITLE_PAYMENT_FAILURE"),
      show: pathname.includes("/failure"),
    },
  ];

  const getDynamicBreadcrumbs = () => {
    let activeCrumbs = crumbs.filter((crumb) => crumb.show);

    const isWNS =
      pathname.includes("/WS") ||
      pathname.includes("/SW") ||
      window.location.search.includes("workflow=WNS");

    if (isWNS) {
      activeCrumbs.splice(1, 0, {
        path: "/digit-ui/citizen/ws-home",
        label: t("ES_TITLE_WATER_AND_SEWERAGE"),
        show: true,
      });

      activeCrumbs.splice(2, 0, {
        path: "/digit-ui/citizen/ws/my-applications",
        label: t("CS_HOME_MY_APPLICATIONS"),
        show: true,
      });

      if (routerState?.fromApplicationDetails) {
        activeCrumbs.splice(3, 0, {
          label: t("WS_APPLICATION_DETAILS_HEADER"),
          show: true,
          onClick: () => window.history.back(),
        });
      }
    }

    activeCrumbs.forEach((crumb, index) => {
      if (index < activeCrumbs.length - 1 && crumb.path === pathname) {
        crumb.path = "";
        crumb.onClick = () =>
          window.history.go(index - (activeCrumbs.length - 1));
      }
    });

    if (activeCrumbs.length > 0) {
      activeCrumbs[activeCrumbs.length - 1].path = "";
      delete activeCrumbs[activeCrumbs.length - 1].onClick;
    }

    return activeCrumbs;
  };

  return (
    <AppContainer>
      <div className="ground-container employee-app-container form-container">
        {!pathname.includes("/success") && (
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
        )}

        <div className="employee-form">
          <div className="employee-form-content">
            <Routes>
              <Route
                path="my-bills/:businessService/*"
                element={
                  <PrivateRoute>
                    <MyBills stateCode={stateCode} />
                  </PrivateRoute>
                }
              />

              <Route
                path="billDetails/:businessService/:consumerCode/:paymentAmt"
                element={
                  <PrivateRoute>
                    <SelectPaymentType
                      {...commonProps}
                      basePath={currentPath}
                    />
                  </PrivateRoute>
                }
              />

              <Route
                path="collect/:businessService/:consumerCode"
                element={
                  <PrivateRoute>
                    <SelectPaymentType
                      {...commonProps}
                      basePath={currentPath}
                    />
                  </PrivateRoute>
                }
              />

              <Route
                path="collect/:businessService/:consumerCode/:tenantId"
                element={
                  <PrivateRoute>
                    <SelectPaymentType
                      {...commonProps}
                      basePath={currentPath}
                    />
                  </PrivateRoute>
                }
              />

              <Route
                path="success/:businessService/:consumerCode/:tenantId"
                element={
                  <PrivateRoute>
                    <SuccessfulPayment {...commonProps} />
                  </PrivateRoute>
                }
              />

              <Route
                path="failure"
                element={
                  <PrivateRoute>
                    <FailedPayment {...commonProps} />
                  </PrivateRoute>
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    </AppContainer>
  );
};

export default CitizenPayment;