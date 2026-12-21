import { Loader, LayoutWrapper } from "@djb25/digit-ui-react-components";
import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { Route, Routes } from "react-router-dom";
import EditPropertyForm from "../../pageComponents/editForm";
import PTAcknowledgement from "../../pageComponents/PTAcknowledgement";

const EditProperty = () => {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  const [params, , clearParams] = Digit.Hooks.useSessionStorage("PT_CREATE_PROPERTY", {});

  const onSuccess = () => {
    clearParams();
    queryClient.invalidateQueries({ queryKey: ["PT_CREATE_PROPERTY"] });
  };

  const currentUserType = window.location.href.includes("/employee/") ? "employee" : "citizen";

  return (
    <Routes>
      <Route
        index
        element={
          <LayoutWrapper layoutClass="action">
            <EditPropertyForm userType={currentUserType} />
          </LayoutWrapper>
        }
      />

      <Route
        path="save-property"
        element={<PTAcknowledgement data={params} onSuccess={onSuccess} userType={currentUserType} isEdit={true} isUpdate={true} />}
      />
    </Routes>
  );
};

export default EditProperty;
