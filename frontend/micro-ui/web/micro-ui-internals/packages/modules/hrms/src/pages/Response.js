import React, { useEffect, useRef } from "react";
import { Card, Banner, CardText, SubmitBar, Loader, ActionBar } from "@djb25/digit-ui-react-components";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const GetMessage = (type, action, isSuccess, isEmployee, t) => {
  return t(`EMPLOYEE_RESPONSE_${action || "CREATE"}_${type}${isSuccess ? "" : "_ERROR"}`);
};

const GetActionMessage = (action, isSuccess, isEmployee, t) => {
  return GetMessage("ACTION", action, isSuccess, isEmployee, t);
};

const BannerPicker = ({ action, isSuccess, isEmployee, data, t }) => {
  return (
    <Banner
      message={GetActionMessage(action, isSuccess, isEmployee, t)}
      applicationNumber={isSuccess ? data?.Employees?.[0]?.code || "" : ""}
      info={isSuccess ? t("HR_EMPLOYEE_ID_LABEL") : ""}
      successful={isSuccess}
    />
  );
};

const Response = (props) => {
  const { t } = useTranslation();
  const location = useLocation();

  const tenantId = Digit.ULBService.getCurrentTenantId();
  const state = location.state || {};

  // Prevent duplicate API calls
  const hasStarted = useRef(false);

  // Call both hooks unconditionally to follow React Hooks rules
  const updateMutation = Digit.Hooks.hrms.useHRMSUpdate(tenantId);
  const createMutation = Digit.Hooks.hrms.useHRMSCreate(tenantId);

  // Select the appropriate mutation
  const mutation = state.key === "UPDATE" ? updateMutation : createMutation;

  // Error handler
  const onError = (error) => {
    console.error("HRMS MUTATION ERROR:", error);
    console.error("HRMS API ERROR RESPONSE:", error?.response?.data);
  };

  // Execute mutation only once
  useEffect(() => {
    if (hasStarted.current || !state.key) return;

    hasStarted.current = true;

    const payload =
      state.key === "UPDATE"
        ? {
            Employees: state.Employees,
          }
        : state;

    mutation.mutate(payload, {
      onSuccess: (data) => {
        console.log("HRMS MUTATION SUCCESS:", data);

        // Preserve existing update flow behavior
        if (state.key === "UPDATE") {
          Digit.SessionStorage.set("isupdate", Math.floor(100000 + Math.random() * 900000));
        }
      },
      onError,
    });
  }, []);

  // Mutation states
  const isLoading = mutation.isIdle || mutation.isPending;
  const isSuccess = mutation.isSuccess;
  const isError = mutation.isError;

  // Extract error message safely
  const errorMessage = mutation.error?.response?.data?.Errors?.[0]?.code || mutation.error?.message || "ERROR";

  // Show loader while request is pending
  if (isLoading) {
    return <Loader />;
  }

  return (
    <Card className="vehicle-details-card">
      <BannerPicker t={t} data={mutation.data} action={state.action} isSuccess={isSuccess} isEmployee={props.parentRoute?.includes("employee")} />

      <CardText>{isSuccess ? t(state.key === "CREATE" ? "HRMS_CREATE_EMPLOYEE_INFO" : "") : isError ? errorMessage : ""}</CardText>

      <ActionBar>
        <Link to={props.parentRoute?.includes("employee") ? "/digit-ui/employee" : "/digit-ui/citizen"}>
          <SubmitBar label={t("CORE_COMMON_GO_TO_HOME")} />
        </Link>
      </ActionBar>
    </Card>
  );
};

export default Response;
