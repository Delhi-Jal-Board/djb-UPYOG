import React from "react";
import { useQuery } from "@tanstack/react-query";

const useLicenseDetails = (tenantId, filters, config) => {
  return useQuery({ queryKey: ['LICENSE_DETAIL', filters, tenantId], queryFn: () => Digit.OBPSService.LicenseDetails(tenantId, filters), ...config });
};

export default useLicenseDetails;
