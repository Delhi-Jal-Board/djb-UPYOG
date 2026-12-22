import { AppContainer, PrivateRoute, ModuleHeader, ArrowLeft, HomeIcon, LayoutWrapper } from "@djb25/digit-ui-react-components";
import React from "react";
import { useTranslation } from "react-i18next";
import { useLocation, Navigate, Routes, Route } from "react-router-dom";
import Inbox from "./Inbox";
import SearchApp from "./SearchApp";
import FixedPointScheduleManagement from "./FixedPointScheduleManagement";
import LiveTrackingSystem from "../../components/LiveTrackingSystem";
import AddFillingPointAddress from "../../components/AddFillingPointAddress";
import AddFixPointAddress from "../../components/AddFixPointAddress";
import WTSearchPointAddress from "../../components/SearchFillingPointAddress";
import VendorAssign from "../../components/VendorAssign";
import Reports from "../../components/Reports";

const EmployeeApp = ({ path }) => {
  const { t } = useTranslation();
  const location = useLocation();

  const hasWtEmployeeAccess =
    Digit?.Utils?.wtAccess?.() ||
    Digit?.Utils?.mtAccess?.() ||
    Digit?.UserService?.hasAccess(["WT_CEMP", "MT_CEMP", "TP_CEMP", "WT_APPROVER", "WT_VERIFIER", "WT_ADMIN", "WT_VENDOR", "MT_VENDOR"]);

  if (!hasWtEmployeeAccess) {
    return <Navigate replace to="/digit-ui/access-denied" />;
  }

  const fixedPointInboxLabel = t("Emergency Inbox") !== "Emergency Inbox" ? `${t("Emergency Inbox")} ${t("ES_COMMON_INBOX")}` : "Emergency Inbox";
  const emergencyRequestLabel =
    t("WT_EMERGENCY_WATER_TANKER_REQUEST") !== "WT_EMERGENCY_WATER_TANKER_REQUEST"
      ? t("WT_EMERGENCY_WATER_TANKER_REQUEST")
      : "Emergency Water Tanker Request";

  sessionStorage.removeItem("revalidateddone");

  /* -------------------------------------------------------------------------- */
  /*                            DYNAMIC BREADCRUMBS                             */
  /* -------------------------------------------------------------------------- */

  const getDynamicBreadcrumbs = () => {
    const pathname = location.pathname;

    let moduleName = "WT";
    if (pathname.includes("/mt/")) moduleName = "MT";
    if (pathname.includes("/tp/")) moduleName = "TP";

    let crumbs = [
      { icon: HomeIcon, path: "/digit-ui/employee" },
      { label: t("WT_MODULE_NAME"), path: `/digit-ui/employee/module/details?moduleName=${moduleName}` },
    ];

    if (pathname.includes("/fixed-point/inbox")) {
      crumbs.push({ label: fixedPointInboxLabel });
    } else if (pathname.includes("/inbox")) {
      let label = "ES_COMMON_INBOX";
      if (pathname.includes("/tp/inbox")) label = "TP_INBOX";
      crumbs.push({ label: t(label) });
    } else if (pathname.includes("/my-bookings")) {
      let label = "WT_SEARCH_BOOKINGS";
      if (pathname.includes("/mt/my-bookings")) label = "MT_SEARCH_BOOKINGS";
      if (pathname.includes("/tp/my-bookings")) label = "TP_SEARCH_BOOKINGS";
      crumbs.push({ label: t(label) });
    } else if (pathname.includes("/fixed-point/request-service")) {
      crumbs.push({ label: emergencyRequestLabel });
    } else if (pathname.includes("/request-service")) {
      crumbs.push({ label: t("WT_REQUEST_SERVICE") });
    } else if (pathname.includes("/fixed-point/booking-details")) {
      crumbs.push({ label: fixedPointInboxLabel, path: `${path}/fixed-point/inbox` });
      crumbs.push({ label: t("WT_BOOKING_DETAILS") });
    } else if (pathname.includes("/booking-details") || pathname.includes("/bookingsearch/booking-details")) {
      const isSearch = pathname.includes("/bookingsearch");
      if (isSearch) {
        crumbs.push({ label: t("WT_SEARCH_BOOKINGS"), path: `${path}/my-bookings` });
      } else {
        crumbs.push({ label: t("ES_COMMON_INBOX"), path: `${path}/inbox` });
      }
      crumbs.push({ label: t("WT_BOOKING_DETAILS") });
    } else if (pathname.includes("/fixed-point-schedule")) {
      crumbs.push({ label: t("WT_FIXED_POINT_SCHEDULE_MANAGEMENT") });
    } else if (pathname.includes("/live-tracking")) {
      crumbs.push({ label: t("WT_LIVE_TRACKING_SYSTEM") });
    } else if (pathname.includes("/add-filling-point-address")) {
      crumbs.push({ label: t("WT_ADD_FILLING_POINT_ADDRESS") });
    } else if (pathname.includes("/add-fix-point-address")) {
      crumbs.push({ label: t("WT_ADD_FIX_POINT_ADDRESS") });
    } else if (pathname.includes("/search-filling-fix-point")) {
      crumbs.push({ label: t("WT_SEARCH_FIX_POINT") });
    } else if (pathname.includes("/vendor-assign")) {
      crumbs.push({ label: t("WT_VENDOR_ASSIGN") });
    }

    return crumbs;
  };

  /* -------------------------------------------------------------------------- */
  /*                               INBOX STATES                                 */
  /* -------------------------------------------------------------------------- */

  const inboxInitialState = {
    searchParams: {
      uuid: { code: "ASSIGNED_TO_ALL", name: "ES_INBOX_ASSIGNED_TO_ALL" },
      services: ["watertanker"],
      applicationStatus: [],
      locality: [],
    },
  };

  const inboxInitialStateMt = {
    searchParams: {
      uuid: { code: "ASSIGNED_TO_ALL", name: "ES_INBOX_ASSIGNED_TO_ALL" },
      services: ["mobileToilet"],
      applicationStatus: [],
      locality: [],
    },
  };

  const inboxInitialStateTp = {
    searchParams: {
      uuid: { code: "ASSIGNED_TO_ALL", name: "ES_INBOX_ASSIGNED_TO_ALL" },
      services: ["treePruning"],
      applicationStatus: [],
      locality: [],
    },
  };

  const inboxInitialStateFixedPoint = {
    searchParams: {
      uuid: { code: "ASSIGNED_TO_ALL", name: "ES_INBOX_ASSIGNED_TO_ALL" },
      services: ["watertanker-fixedpoint"],
      applicationStatus: [],
      locality: [],
    },
  };

  const ApplicationDetails = Digit?.ComponentRegistryService?.getComponent("ApplicationDetails");

  const WTCreate = Digit?.ComponentRegistryService?.getComponent("WTCreate");
  const WTEmergencyFixedPointCreate = Digit?.ComponentRegistryService?.getComponent("WTEmergencyFixedPointCreate");

  /* -------------------------------------------------------------------------- */
  /*                                   RETURN                                   */
  /* -------------------------------------------------------------------------- */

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
        {/* ----------------------------- ROUTES ----------------------------- */}
        <div className="employee-form">
          <div className="employee-form-content">
            {/* WT Inbox */}
            <Routes>
              <Route
                path="inbox/*"
                element={
                  <PrivateRoute>
                    <Inbox
                      useNewInboxAPI
                      parentRoute={path}
                      businessService="watertanker"
                      moduleCode="WT"
                      filterComponent="WT_INBOX_FILTER"
                      initialStates={inboxInitialState}
                      isInbox
                    />
                  </PrivateRoute>
                }
              />
              <Route
                path="fixed-point/inbox/*"
                element={
                  <PrivateRoute>
                    <Inbox
                      useNewInboxAPI
                      parentRoute={path}
                      businessService="watertanker-fixedpoint"
                      detailRoute={`${path}/fixed-point/booking-details`}
                      moduleCode="WT"
                      filterComponent="WT_INBOX_FILTER"
                      initialStates={inboxInitialStateFixedPoint}
                      isInbox
                    />
                  </PrivateRoute>
                }
              />
              <Route
                path="mt/inbox/*"
                element={
                  <PrivateRoute>
                    <Inbox
                      useNewInboxAPI
                      parentRoute={path}
                      moduleCode="MT"
                      businessService="mobileToilet"
                      filterComponent="WT_INBOX_FILTER"
                      initialStates={inboxInitialStateMt}
                      isInbox
                    />
                  </PrivateRoute>
                }
              />
              <Route
                path="tp/inbox/*"
                element={
                  <PrivateRoute>
                    <Inbox
                      useNewInboxAPI
                      parentRoute={path}
                      moduleCode="TP"
                      businessService="treePruning"
                      filterComponent="WT_INBOX_FILTER"
                      initialStates={inboxInitialStateTp}
                      isInbox
                    />
                  </PrivateRoute>
                }
              />
              <Route
                path="request-service/*"
                element={
                  <PrivateRoute>
                    <WTCreate />
                  </PrivateRoute>
                }
              />
              <Route
                path="mt/request-service/*"
                element={
                  <PrivateRoute>
                    <WTCreate />
                  </PrivateRoute>
                }
              />
              <Route
                path="tp/request-service/*"
                element={
                  <PrivateRoute>
                    <WTCreate />
                  </PrivateRoute>
                }
              />
              <Route
                path="fixed-point/request-service/*"
                element={
                  <PrivateRoute>
                    <WTEmergencyFixedPointCreate />
                  </PrivateRoute>
                }
              />
              <Route
                path="fixed-point/booking-details/:id"
                element={
                  <PrivateRoute>
                    <LayoutWrapper layoutClass="action">
                      <ApplicationDetails parentRoute={path} />
                    </LayoutWrapper>
                  </PrivateRoute>
                }
              />
              <Route
                path="booking-details/:id"
                element={
                  <PrivateRoute>
                    <LayoutWrapper layoutClass="action">
                      <ApplicationDetails parentRoute={path} />
                    </LayoutWrapper>
                  </PrivateRoute>
                }
              />
              <Route
                path="bookingsearch/booking-details/:id"
                element={
                  <PrivateRoute>
                    <LayoutWrapper layoutClass="normal">
                      <ApplicationDetails parentRoute={path} />
                    </LayoutWrapper>
                  </PrivateRoute>
                }
              />
              <Route
                path="my-bookings/*"
                element={
                  <PrivateRoute>
                    <SearchApp parentRoute={path} moduleCode="WT" />
                  </PrivateRoute>
                }
              />
              <Route
                path="mt/my-bookings/*"
                element={
                  <PrivateRoute>
                    <SearchApp parentRoute={path} moduleCode="MT" />
                  </PrivateRoute>
                }
              />
              <Route
                path="tp/my-bookings/*"
                element={
                  <PrivateRoute>
                    <SearchApp parentRoute={path} moduleCode="TP" />
                  </PrivateRoute>
                }
              />
              <Route
                path="fixed-point-schedule"
                element={
                  <PrivateRoute>
                    <FixedPointScheduleManagement />
                  </PrivateRoute>
                }
              />
              <Route
                path="live-tracking"
                element={
                  <PrivateRoute>
                    <LiveTrackingSystem />
                  </PrivateRoute>
                }
              />
              <Route
                path="add-filling-point-address"
                element={
                  <PrivateRoute>
                    <AddFillingPointAddress />
                  </PrivateRoute>
                }
              />
              <Route
                path="add-fix-point-address"
                element={
                  <PrivateRoute>
                    <AddFixPointAddress />
                  </PrivateRoute>
                }
              />
              <Route
                path="search-filling-fix-point"
                element={
                  <PrivateRoute>
                    <WTSearchPointAddress />
                  </PrivateRoute>
                }
              />
              <Route
                path="vendor-assignment"
                element={
                  <PrivateRoute>
                    <VendorAssign />
                  </PrivateRoute>
                }
              />
              <Route
                path="reports/*"
                element={
                  <PrivateRoute>
                    <LayoutWrapper layoutClass="normal">
                      <Reports t={t} parentRoute={path} moduleCode="WT" />
                    </LayoutWrapper>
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

export default EmployeeApp;
