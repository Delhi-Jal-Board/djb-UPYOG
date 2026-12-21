import React from "react";
import { Loader } from "@djb25/digit-ui-react-components";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { Route, Routes, useNavigate, useLocation, useMatch } from "react-router-dom";

import CreatePropertyForm from "../../pageComponents/createForm";
import PropertyPreview from "../../pageComponents/PropertyPreview";
import PTAcknowledgement from "../../pageComponents/PTAcknowledgement";

const NewApplication = ({ path }) => {
  let config = [];
  const { t } = useTranslation();

  const queryClient = useQueryClient();
  const location = useLocation();
  const navigate = useNavigate();

  const match = useMatch(`${path || "/digit-ui/employee/new-application"}/*`);

  const basePath = match?.pathnameBase || path || "/digit-ui/employee/new-application";

  const { pathname, search } = location;

  const stateId = Digit.ULBService.getStateId();
  const tenantId = Digit.ULBService.getCurrentTenantId();

  const [params, setParams, clearParams] = Digit.Hooks.useSessionStorage("PT_CREATE_PROPERTY", {});

  let { data: commonFields, isLoading } = Digit.Hooks.pt.useMDMS(stateId, "PropertyTax", "CommonFieldsConfig");

  const redirectUrl = new URLSearchParams(search).get("redirectToUrl") || new URLSearchParams(search).get("redirectUrl");

  const createProperty = async (key, data) => {
    navigate(`${basePath}/save-property${search}`, {
      state: {
        property: data?.property,
      },
    });
  };

  const onSuccess = () => {
    clearParams();
    queryClient.invalidateQueries({
      queryKey: ["PT_CREATE_PROPERTY"],
    });
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <Routes>
      <Route index element={<CreatePropertyForm onSelect={createProperty} value={params} userType={"employee"} redirectUrl={redirectUrl} />} />

      <Route
        path="preview"
        element={<PropertyPreview onSelect={createProperty} redirectUrl={redirectUrl} userType={"employee"} onSuccess={onSuccess} />}
      />

      <Route
        path="save-property"
        element={<PTAcknowledgement data={params} onSuccess={onSuccess} redirectUrl={redirectUrl} userType={"employee"} />}
      />
    </Routes>
  );
};

export default NewApplication;
