import React from "react";
import { useQuery } from "@tanstack/react-query";

const useBusinessServiceData = (tenantId, businessServices, config) => {
  return useQuery({ queryKey: ['BUSSRVICEDATA_DETAIL', businessServices, tenantId], queryFn: () => Digit.WorkflowService.init(tenantId, businessServices), ...config });
};

export default useBusinessServiceData;
