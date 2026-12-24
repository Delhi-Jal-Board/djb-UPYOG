import { PrivateRoute } from "@djb25/digit-ui-react-components";
import React from "react";
import { useTranslation } from "react-i18next";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import FormBuilder from "../components/FormBuilder";
import FormList from "../components/FormList";
import FormRenderer from "../components/FormRenderer";
import ConfigFormRenderer from "../components/ConfigFormRenderer";

const FormioApp = ({ path, url, userType }) => {
    const { t } = useTranslation();
    const location = useLocation();
    const mobileView = innerWidth <= 640;

    return (
        <div className="ground-container">
            <p className="breadcrumb" style={{ marginLeft: mobileView ? "1vw" : "15px" }}>
                <Link to="/digit-ui/employee" style={{ cursor: "pointer", color: "#666" }}>
                    {t("HOME") || "Home"}
                </Link>{" "}
                / <span>{t("ACTION_TEST_FORMIO") || "Form.io"}</span>
            </p>
            <Routes>
                <Route path="formio/*" element={<PrivateRoute><FormBuilder /></PrivateRoute>} />
                <Route path="formlist/*" element={<PrivateRoute><FormList /></PrivateRoute>} />
                <Route path="form-fill/*" element={<PrivateRoute><FormRenderer /></PrivateRoute>} />
                <Route path="config-form/*" element={<PrivateRoute><ConfigFormRenderer /></PrivateRoute>} />
            </Routes>
        </div>
    );
};

export default FormioApp;
