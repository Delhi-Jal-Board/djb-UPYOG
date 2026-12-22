import { AppContainer, ArrowLeft, BreadCrumb, HomeIcon, LayoutWrapper, ModuleHeader } from "@djb25/digit-ui-react-components";
import React from "react";
import { useTranslation } from "react-i18next";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { CommonPTLinks } from "../../Module";
import EditProperty from "../citizen/EditProperty";
import ViewProperty from "../pageComponents/ViewProperty";
import NewApplication from "./NewApplication";
import Search from "./Search";

const EmployeeApp = ({ path, url, userType }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const urlpropertyId = new URLSearchParams(location.search).get("propertyId");
  const urltenantId = new URLSearchParams(location.search).get("tenantId");
  const mobileView = innerWidth <= 640;

  const getBreadcrumbLabel = () => {
    const pathname = location.pathname;

    if (pathname.includes("/commonpt/new-application")) return "PT_CREATE_PROPERTY";
    else if (pathname.includes("/commonpt/search")) return "SEARCH_PROPERTY";
    else if (pathname.includes("/view-property")) return "PT_PROPERTY_INFORMATION";
    else if (pathname.includes("/edit-property")) return "PT_UPDATE_PROPERTY_BUTTON";

    return "ES_COMMON_INBOX";
  };

  const breadcrumbs = [{ icon: HomeIcon, path: "/digit-ui/employee" }, { label: t(getBreadcrumbLabel()) }];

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
          onLeftClick={() => navigate(-1)}
          breadcrumbs={breadcrumbs}
        />

        <div className="employee-form">
          <div className="employee-form-content">
            <Routes>
              <Route index element={<CommonPTLinks matchPath={path} userType={userType} />} />

              <Route
                path="new-application/*"
                element={
                  <LayoutWrapper layoutClass="action">
                    <NewApplication />
                  </LayoutWrapper>
                }
              />

              <Route path="search" element={<Search />} />

              <Route path="view-property" element={<ViewProperty />} />

              <Route path="edit-property/:propertyId/*" element={<EditProperty />} />
            </Routes>
          </div>
        </div>
      </div>
    </AppContainer>
  );
};

export default EmployeeApp;
