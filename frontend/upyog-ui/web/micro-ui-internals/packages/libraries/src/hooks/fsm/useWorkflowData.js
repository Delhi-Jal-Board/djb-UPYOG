import React from "react";
import { useQuery } from "@tanstack/react-query";
import { WorkflowService } from "../../services/elements/WorkFlow";

const useWorkflowData = (tenantId, businessIds) => {
  return useQuery({ queryKey: ["WORKFLOW_BY_ID"], queryFn: () => WorkflowService.getByBusinessId(tenantId, businessIds), staleTime: Infinity });
};

export default useWorkflowData;
