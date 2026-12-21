import React from "react";
import { Loader } from "@djb25/digit-ui-react-components";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { Navigate, Route, Routes, useLocation, useNavigate, useMatch } from "react-router-dom";
import { createConfig } from "../../../config/Create/createConfig";

const VENDOREMPCreate = ({ parentRoute }) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const match = useMatch("/digit-ui/employee/vendor/registry/*");
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const stateId = Digit.ULBService.getStateId();

  let config = [];

  const [params, setParams, clearParams] = Digit.Hooks.useSessionStorage("VENDOR_Test", {});

  const basePath = match?.pathnameBase || pathname.substring(0, pathname.lastIndexOf("/"));

  const goNext = (skipStep, index, isAddMultiple, key) => {
    let currentPath = pathname.split("/").pop();
    const lastchar = currentPath.charAt(currentPath.length - 1);
    let isMultiple = false;
    let nextPage;

    if (Number(parseInt(currentPath)) || currentPath === "0" || currentPath === "-1") {
      if (currentPath === "-1" || currentPath === "-2") {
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

    const { nextStep = {} } = config.find((routeObj) => routeObj.route === (currentPath || "0")) || {};

    if (isAddMultiple) {
      nextStep = key;
    }

    if (nextStep === null) {
      navigate(`${basePath}/check`, { replace: skipStep });
      return;
    }

    if (!isNaN(nextStep.split("/").pop())) {
      nextPage = `${basePath}/${nextStep}`;
    } else {
      nextPage = isMultiple && nextStep !== "map" ? `${basePath}/${nextStep}/${index}` : `${basePath}/${nextStep}`;
    }

    navigate(nextPage, { replace: skipStep });
  };

  if (params && Object.keys(params).length > 0 && window.location.href.includes("/info") && sessionStorage.getItem("docReqScreenByBack") !== "true") {
    clearParams();
    queryClient.invalidateQueries({ queryKey: ["VEN_CREATE"] });
  }

  const astcreate = async () => {
    navigate(`${basePath}/acknowledgement`);
  };

  function handleSelect(key, data, skipStep, index, isAddMultiple = false) {
    if (key === "owners") {
      let owners = params.owners || [];
      owners[index] = data;
      setParams({ ...params, [key]: [...owners] });
    } else if (key === "units") {
      const units = data;
      setParams({ ...params, units });
    } else {
      setParams({ ...params, [key]: { ...params[key], ...data } });
    }

    goNext(skipStep, index, isAddMultiple, key);
  }

  const handleSkip = () => {};
  const handleMultiple = () => {};

  const onSuccess = () => {
    clearParams();
    queryClient.invalidateQueries({ queryKey: ["VEN_CREATE"] });
  };

  let isLoading;

  if (isLoading) {
    return <Loader />;
  }

  const commonFields = createConfig;

  commonFields.forEach((obj) => {
    config = config.concat(obj.body.filter((a) => !a.hideInCitizen));
  });

  config.indexRoute = "info";

  const CheckPage = Digit?.ComponentRegistryService?.getComponent("ASTCheckPage");

  return (
    <Routes>
      {config.map((routeObj, index) => {
        const { component, texts, inputs, key } = routeObj;
        const Component = typeof component === "string" ? Digit.ComponentRegistryService.getComponent(component) : component;

        return (
          <Route
            path={routeObj.route}
            key={index}
            element={
              <Component config={{ texts, inputs, key }} onSelect={handleSelect} onSkip={handleSkip} t={t} formData={params} onAdd={handleMultiple} />
            }
          />
        );
      })}

      {/*
      <Route
        path="check"
        element={<CheckPage onSubmit={astcreate} value={params} />}
      />
      <Route
        path="acknowledgement"
        element={<NewResponse data={params} onSuccess={onSuccess} />}
      />
      */}

      <Route path="*" element={<Navigate to={`${basePath}/${config.indexRoute}`} replace />} />
    </Routes>
  );
};

export default VENDOREMPCreate;
