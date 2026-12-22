import React from "react";
import { Navigate } from "react-router-dom";
import { hasAnyPermission } from "../utils/accessControl";

const PermissionGuard = ({
  permissions = [],
  children,
  redirectTo = "/digit-ui/citizen/ekyc-home",
}) => {
  const allowed = hasAnyPermission(permissions);

  if (!allowed) {
    return <Navigate to={redirectTo} replace />;
  }

  return children;
};

export default PermissionGuard;