import React, { Suspense, lazy, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Switch, Route, useLocation, matchPath } from "react-router-dom";

import {
  AppContainer,
  PrivateRoute,
  ModuleHeader,
  ArrowLeft,
  HomeIcon,
  LayoutWrapper,
  Loader,
  NotFound
} from "@djb25/digit-ui-react-components";

import { ekycRoutes } from "../../config/Routes";

// Lazy-loaded components
const Inbox = lazy(() => import("../../components/Inbox.js"));
const Review = lazy(() => import("../../components/Review"));
const AdminDashboard = lazy(() => import("../../components/AdminDashboard.js"));
const VendorDetailsCard = lazy(() => import("../../components/VendorDetailsCard.js"));
const SupervisorDetailsCard = lazy(() => import("../../components/SupervisorDetailsCard.js"));
const SurveyorDetailsCard = lazy(() => import("../../components/SurveyorDetailsCard.js"));
const WorkOrder = lazy(() => import("./WorkOrder"));

const stripSlashes = (s = "") => s.replace(/^\/+|\/+$/g, "");

// Breadcrumb hook
const useBreadcrumbs = (basePath) => {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  return useMemo(() => {
    const crumbs = [
      { icon: HomeIcon, path: "/digit-ui/employee" },
      { label: t("ACTION_TEST_EKYC"), path: "/digit-ui/employee/module/details" },
    ];

    for (const route of ekycRoutes) {
      let params = null;

      for (const p of [].concat(route.path)) {
        const match = matchPath(pathname, {
          path: `${basePath}/${stripSlashes(p)}`,
          exact: true,
        });

        if (match) {
          params = match.params;
          break;
        }
      }

      if (!params) continue;

      const fillParams = (url) =>
        Object.entries(params).reduce(
          (acc, [key, val]) =>
            val
              ? acc.replace(new RegExp(`:${key}\\??(?!\\w)`, "g"), val)
              : acc,
          url
        );

      if (Array.isArray(route.breadcrumb)) {
        route.breadcrumb.forEach(({ label, path }) =>
          crumbs.push({
            label: t(label),
            ...(path ? { path: fillParams(path) } : {}),
          })
        );
      } else {
        crumbs.push({ label: t(route.breadcrumb) });
      }

      break;
    }

    return crumbs;
  }, [pathname, basePath, t]);
};

// Employee application
const EmployeeApp = ({ path }) => {
  const breadcrumbs = useBreadcrumbs(path);

  useEffect(() => {
    sessionStorage.removeItem("revalidateddone");
  }, []);

  // Route configuration
  const routes = useMemo(() => {
    const createRoute = (
      paths,
      Component,
      { layout = "normal", props = {} } = {}
    ) => {
      const Routed = (routeProps) => (
        <LayoutWrapper layoutClass={layout}>
          <Component {...routeProps} {...props} />
        </LayoutWrapper>
      );

      return {
        key: [].concat(paths).join("|"),
        path: [].concat(paths),
        exact: true,
        component: Routed,
      };
    };

    return [
      createRoute(`${path}/inbox`, Inbox, {
        props: { parentRoute: path },
      }),

      createRoute(`${path}/review/:kno`, Review, {
        layout: "action",
      }),

      createRoute(
        [`${path}/admin-dashboard`, `${path}/data-report`],
        AdminDashboard
      ),

      createRoute(`${path}/vendors/:vendorId`, VendorDetailsCard),

      createRoute(
        `${path}/supervisor-dashboard/:id`,
        SupervisorDetailsCard
      ),

      createRoute(
        `${path}/surveyor-dashboard/:id?`,
        SurveyorDetailsCard
      ),

      createRoute(`${path}/work-order`, WorkOrder),
    ];
  }, [path]);

  return (
    <AppContainer>
      <div className="ground-container employee-app-container form-container">
        <ModuleHeader
          leftContent={
            <React.Fragment>
              <ArrowLeft className="icon" />
              Back
            </React.Fragment>
          }
          onLeftClick={() => window.history.back()}
          breadcrumbs={breadcrumbs}
        />

        <div className="employee-form">
          <Suspense fallback={<Loader />}>
            <Switch>
              {/* Valid eKYC routes */}
              {routes.map(({ key, ...route }) => (
                <PrivateRoute key={key} {...route} />
              ))}

              {/* Fallback for all invalid eKYC routes */}
              <Route component={NotFound} />
            </Switch>
          </Suspense>
        </div>
      </div>
    </AppContainer>
  );
};

export default EmployeeApp;