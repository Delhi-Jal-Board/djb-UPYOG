import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { Navigate, Route, Routes, useNavigate, useLocation } from "react-router-dom";
import { newConfig as newConfigEDCR } from "../../../../config/edcrConfig";
// import { uuidv4 } from "../../../utils";
import EDCRAcknowledgement from "./EDCRAcknowledgement";
import { APPLICATION_PATH } from "./utils";

/*
  This file sets up the CreateAnonymousEDCR component, which manages the anonymous EDCR creation process.
  It initializes state variables, fetches configurations, and sets up routing for the EDCR workflow.
*/
const CreateAnonymousEDCR = ({ parentRoute }) => {
  const queryClient = useQueryClient();
  const {match} = Digit.Hooks.useModuleBasePath();
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  let config = [];
  const [params, setParams, clearParams] = Digit.Hooks.useSessionStorage("EDCR_CREATE", {});
  const [isShowToast, setIsShowToast] = useState(null);
  const [isSubmitBtnDisable, setIsSubmitBtnDisable] = useState(false);
  Digit.SessionStorage.set("EDCR_BACK", "IS_EDCR_BACK");

  // Fetching state ID and configuration for EDCR forms
  const stateId = Digit.ULBService.getStateId();
  let { data: newConfig } = Digit.Hooks.obps.SearchMdmsTypes.getFormConfig(stateId, []);
  const generateTransactionNumber = () => {
    return "TRA" + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
  };

  function handleSelect(key, data, skipStep, index) {
    setIsSubmitBtnDisable(true);

    const loggedInuserInfo = Digit.UserService.getUser();
    const userInfo = { uuid: "", tenantId: Digit.ULBService.getCurrentTenantId() };
    const transactionNumber = generateTransactionNumber();
    const applicantName = data?.applicantName;
    const file = data?.file;
    const tenantId = data?.tenantId?.code;
    const appliactionType = "BUILDING_PLAN_SCRUTINY";
    const applicationSubType = "NEW_CONSTRUCTION";

    // Construct EDCR request payload
    const edcrRequest = {
      transactionNumber,
      edcrNumber: "",
      planFile: null,
      tenantId: Digit.ULBService.getCurrentTenantId(),
      RequestInfo: {
        apiId: "",
        ver: "",
        ts: "",
        action: "",
        did: "",
        authToken: "",
        key: "",
        msgId: "",
        correlationId: "",
        userInfo: userInfo,
      },
      applicantName,
      appliactionType,
      applicationSubType,
    };
    let bodyFormData = new FormData();
    bodyFormData.append("edcrRequest", JSON.stringify(edcrRequest));
    bodyFormData.append("planFile", file);
    // API call to create EDCR request
    Digit.EDCRService.anonymousCreate({ data: bodyFormData }, tenantId)

      .then((result, err) => {
        setIsSubmitBtnDisable(false);
        if (result?.data?.edcrDetail) {
          setParams(result?.data?.edcrDetail);
          navigate(`${APPLICATION_PATH}/citizen/core/edcr/scrutiny/acknowledgement`, { data: result?.data?.edcrDetail });
        }
      })
      .catch((e) => {
        setParams({ data: e?.response?.data?.errorCode ? e?.response?.data?.errorCode : "BPA_INTERNAL_SERVER_ERROR", type: "ERROR" });
        setIsSubmitBtnDisable(false);
        navigate(`${APPLICATION_PATH}/citizen/core/edcr/scrutiny/acknowledgement`);
        setIsShowToast({ key: true, label: e?.response?.data?.errorCode ? e?.response?.data?.errorCode : "BPA_INTERNAL_SERVER_ERROR" });
      });
  }

  const handleSkip = () => {};
  const handleMultiple = () => {};

  const onSuccess = () => {
    sessionStorage.removeItem("CurrentFinancialYear");
    queryClient.invalidateQueries("TL_CREATE_TRADE");
  };
  // Configuring form steps based on state-level configuration
  newConfig = newConfig?.EdcrConfig ? newConfig?.EdcrConfig : newConfigEDCR;
  newConfig.forEach((obj) => {
    config = config.concat(obj.body.filter((a) => !a.hideInCitizen));
  });
  config.indexRoute = "home";
  return (
    <Routes>
      {config.map((routeObj, index) => {
        const { component, texts, inputs, key } = routeObj;
        const Component = typeof component === "string" ? Digit.ComponentRegistryService.getComponent(component) : component;
        return (
          <Route path={`${match.path}/${routeObj.route}`} key={index}>
            <Component
              config={{ texts, inputs, key }}
              onSelect={handleSelect}
              onSkip={handleSkip}
              t={t}
              formData={params}
              onAdd={handleMultiple}
              isShowToast={isShowToast}
              isSubmitBtnDisable={isSubmitBtnDisable}
              setIsShowToast={setIsShowToast}
            />
          </Route>
        );
      })}
      <Route path={`${match.path}/acknowledgement`}>
        <EDCRAcknowledgement data={params} onSuccess={onSuccess} />
      </Route>
      <Route>
        <Navigate to={`${match.path}/${config.indexRoute}`} />
      </Route>
    </Routes>
  );
};

export default CreateAnonymousEDCR;
