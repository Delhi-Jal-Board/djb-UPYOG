import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { Navigate, Route, useNavigate, useLocation, Routes } from "react-router-dom";
import { commonConfig } from "../../../config/config";
import VerticalTimeline from "../../../components/VerticalTimeline"; // Import the new component

const WTCreate = () => {
  const queryClient = useQueryClient();
  const match = Digit.Hooks.useModuleBasePath();
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  let config = [];
  const [params, setParams, clearParams] = Digit.Hooks.useSessionStorage("WT_Create", {});
  const userInfo = Digit.UserService.getUser();
  const tenantId = Digit.ULBService.getCurrentTenantId();
  const uuid = userInfo?.info?.uuid;
  const { data: userDetails, isLoading: isUserLoading } = Digit.Hooks.useUserSearch(tenantId, { uuid: [uuid] }, {}, { enabled: uuid ? true : false });

  // Sets the serviceType in case of employee side for WT, MT, and TP
  if ((!params.serviceType || Object.keys(params.serviceType).length === 0) && pathname.includes("employee")) {
    if (pathname.includes("mt")) {
      setParams({
        serviceType: {
          serviceType: {
            code: "MobileToilet",
            i18nKey: "Mobile Toilet",
            value: "Mobile Toilet",
          },
        },
      });
    } else if (pathname.includes("tp")) {
      setParams({
        serviceType: {
          serviceType: {
            code: "TREE_PRUNING",
            i18nKey: "Tree Pruning",
            value: "Tree Pruning",
          },
        },
      });
    } else {
      setParams({
        serviceType: {
          serviceType: {
            code: "WT",
            i18nKey: "Water Tanker",
            value: "Water Tanker",
          },
        },
      });
    }
  }

  const goNext = (skipStep, index, isAddMultiple, key) => {
    let currentPath = pathname.split("/").pop(),
      lastchar = currentPath.charAt(currentPath.length - 1),
      isMultiple = false,
      nextPage;
    if (Number(parseInt(currentPath)) || currentPath == "0" || currentPath == "-1") {
      if (currentPath == "-1" || currentPath == "-2") {
        currentPath = pathname.slice(0, -3);
        currentPath = currentPath.split("/").pop();
        isMultiple = true;
      } else {
        currentPath = pathname.slice(0, -2);
        currentPath = currentPath.split("/").pop();
        isMultiple = true;
      }
    } else {
      isMultiple = false;
    }
    if (!isNaN(lastchar)) {
      isMultiple = true;
    }
    let routeObj = config.find((routeObj) => (key ? routeObj.key === key : routeObj.route === currentPath));
    if (!routeObj) routeObj = config.find((routeObj) => routeObj.route === currentPath);
    let { nextStep = {} } = routeObj || {};

    let redirectWithHistory = (to) => navigate(to);
    if (skipStep) {
      redirectWithHistory = (to) => navigate(to, { replace: true });
    }
    if (isAddMultiple) {
      nextStep = key;
    }
    // Change next step to "toiletRequest-details" if the current step is "request-details" and the service type code is not "WT".
    if (nextStep === "request-details") {
      const code = params?.serviceType?.serviceType?.code;
      if (code === "MobileToilet") {
        nextStep = "toiletRequest-details";
      } else if (code === "TREE_PRUNING") {
        nextStep = "treePruningRequest-details";
      }
    }
    if (nextStep === null) {
      return redirectWithHistory(`${match.path}/check`);
    }
    if (!isNaN(nextStep.split("/").pop())) {
      nextPage = `${match.path}/${nextStep}`;
    } else {
      nextPage = isMultiple && nextStep !== "map" ? `${match.path}/${nextStep}/${index}` : `${match.path}/${nextStep}`;
    }

    redirectWithHistory(nextPage);
  };

  if (
    params &&
    Object.keys(params).length > 0 &&
    window.location.href.includes("/service-type") &&
    sessionStorage.getItem("docReqScreenByBack") !== "true"
  ) {
    clearParams();
    queryClient.invalidateQueries({ queryKey: ["WT_Create"] });
  }

  const wt_create = async () => {
    if (params?.serviceType?.serviceType?.code === "WT") {
      navigate(`${match.path}/wt-acknowledgement`);
    }
    if (params?.serviceType?.serviceType?.code === "MobileToilet") {
      navigate(`${match.path}/mt-acknowledgement`);
    }
    if (params?.serviceType?.serviceType?.code === "TREE_PRUNING") {
      navigate(`${match.path}/tp-acknowledgement`);
    }
  };

  function handleSelect(key, data, skipStep, index, isAddMultiple = false) {
    if (key === "owners") {
      let owners = params.owners || [];
      owners[index] = data;
      setParams({ ...params, ...{ [key]: [...owners] } });
    } else if (key === "units") {
      let units = params.units || [];
      // if(index){units[index] = data;}else{
      units = data;

      setParams({ ...params, units });
    } else {
      setParams({ ...params, ...{ [key]: { ...params[key], ...data } } });
    }
    if (data?.silent) return;
    goNext(skipStep, index, isAddMultiple, key);
  }

  const onSuccess = () => {
    clearParams();
    queryClient.invalidateQueries({ queryKey: ["WT_Create"] });
  };

  let commonFields = commonConfig;
  commonFields.forEach((obj) => {
    config = config.concat(obj.body.filter((a) => !a.hideInCitizen));
  });

  // Changes the indexRoute based on the pathname
  config.indexRoute = pathname.includes("citizen") ? "service-type" : "info";

  const CheckPage = Digit?.ComponentRegistryService?.getComponent("WTCheckPage");
  const WTAcknowledgement = Digit?.ComponentRegistryService?.getComponent("WTAcknowledgement");
  const MTAcknowledgement = Digit?.ComponentRegistryService?.getComponent("MTAcknowledgement");
  const TPAcknowledgement = Digit?.ComponentRegistryService?.getComponent("TPAcknowledgement");

  const formStepRoutes = ["applicant-details", "address-details", "request-details", "toiletRequest-details", "treePruningRequest-details"];
  const isFormStep = formStepRoutes.some((route) => pathname.includes(route));

  const sectionRefs = useRef({});

  useEffect(() => {
    if (isFormStep) {
      const currentRoute = pathname.split("/").pop();
      if (sectionRefs.current[currentRoute]) {
        sectionRefs.current[currentRoute].scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [pathname, isFormStep]);

  return (
    <React.Fragment>
      <div className="employee-form-section-wrapper">
        {!pathname.includes("/info") && <VerticalTimeline config={config} showFinalStep={true} />}
        <div className="employee-form-section">
          <Routes>
            <Route path="check" element={<CheckPage onSubmit={wt_create} value={params} />} />
            <Route path="wt-acknowledgement" element={<WTAcknowledgement data={params} onSuccess={onSuccess} />} />
            <Route path="mt-acknowledgement" element={<MTAcknowledgement data={params} onSuccess={onSuccess} />} />
            <Route path="tp-acknowledgement" element={<TPAcknowledgement data={params} onSuccess={onSuccess} />} />
            {config.map((routeObj, index) => {
              if (!formStepRoutes.includes(routeObj.route)) {
                const { component, texts, inputs, key, additionaFields } = routeObj;
                const Component = typeof component === "string" ? Digit.ComponentRegistryService.getComponent(component) : component;
                return <Route key={index} path={routeObj.route} element={<Component config={{ ...routeObj, texts, inputs, key, additionaFields }} onSelect={handleSelect} t={t} formData={params} userDetails={userDetails?.user?.[0]} />} />;
              }
              return null;
            })}
            {formStepRoutes.map((formStepRoute) => <Route key={formStepRoute} path={formStepRoute} element={<div className="single-page-form-container">
                {config
                  .filter((routeObj) => formStepRoutes.includes(routeObj.route))
                  .map((routeObj, index) => {
                    const { component, texts, inputs, key, additionaFields } = routeObj;
                    const Component = typeof component === "string" ? Digit.ComponentRegistryService.getComponent(component) : component;

                    // Hide request-details variants that don't match the current service type
                    const code = params?.serviceType?.serviceType?.code;
                    if (routeObj.route === "request-details" && code !== "WT") return null;
                    if (routeObj.route === "toiletRequest-details" && code !== "MobileToilet") return null;
                    if (routeObj.route === "treePruningRequest-details" && code !== "TREE_PRUNING") return null;

                    return (
                      <div key={index} ref={(el) => (sectionRefs.current[routeObj.route] = el)} className="form-section-unit">
                        <Component
                          config={{ ...routeObj, isCollapsible: true, defaultOpen: true }}
                          onSelect={handleSelect}
                          t={t}
                          formData={params}
                          userDetails={userDetails?.user?.[0]}
                        />
                      </div>
                    );
                  })}
              </div>} />)}
            <Route path="*" element={<Navigate replace to={config.indexRoute} />} />
          </Routes>
        </div>
      </div>
    </React.Fragment>
  );
};

export default WTCreate;
