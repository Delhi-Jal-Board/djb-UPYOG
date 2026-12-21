import { Loader, LayoutWrapper } from "@djb25/digit-ui-react-components";
import React, { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { Navigate, Route, Routes, useLocation, useMatch, useNavigate } from "react-router-dom";
// import { newConfig } from "../../../config/Create/config";
import CreatePropertyForm from "../../pageComponents/createForm";
import PropertyPreview from "../../pageComponents/PropertyPreview";
import PTAcknowledgement from "../../pageComponents/PTAcknowledgement";

const CreateProperty = ({ parentRoute, onSelect }) => {
  const queryClient = useQueryClient();
  const match = useMatch(`${parentRoute}/*`);
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const location = useLocation();
  const navigate = useNavigate();

  const stateId = Digit.ULBService.getStateId();

  let config = [];

  const [params, setParams, clearParams] = Digit.Hooks.useSessionStorage("PT_CREATE_PROPERTY", {});

  let { data: commonFields, isLoading } = Digit.Hooks.pt.useMDMS(stateId, "PropertyTax", "CommonFieldsConfig");

  const search = location.search;

  const redirectUrl = new URLSearchParams(search).get("redirectToUrl") || new URLSearchParams(search).get("redirectUrl");

  const basePath = match?.pathnameBase || parentRoute;

  const createProperty = async (key, data) => {
    navigate(`${basePath}/save-property${search}`, {
      state: { property: data?.property },
    });
  };

  const onSuccess = () => {
    clearParams();
    queryClient.invalidateQueries({ queryKey: ["PT_CREATE_PROPERTY"] });
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <Routes>
      <Route
        index
        element={
          <LayoutWrapper layoutClass="action">
            <CreatePropertyForm onSelect={createProperty} value={params} userType={"citizen"} redirectUrl={redirectUrl} />
          </LayoutWrapper>
        }
      />

      <Route
        path="preview"
        element={
          <LayoutWrapper layoutClass="action">
            <PropertyPreview onSelect={createProperty} redirectUrl={redirectUrl} userType={"citizen"} onSuccess={onSuccess} />
          </LayoutWrapper>
        }
      />

      <Route
        path="save-property"
        element={<PTAcknowledgement data={params} onSuccess={onSuccess} redirectUrl={redirectUrl} userType={"citizen"} />}
      />

      <Route path="*" element={<Navigate to={basePath} replace />} />
    </Routes>
  );
};

export default CreateProperty;
