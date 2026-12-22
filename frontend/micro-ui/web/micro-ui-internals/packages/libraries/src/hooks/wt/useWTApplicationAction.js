import { useMutation } from "@tanstack/react-query";

import ApplicationUpdateActionsWT from "../../services/molecules/WT/ApplicationUpdateActionsWT";

const useWTApplicationAction = (tenantId) => {
  
  return useMutation({ mutationFn: (applicationData) => ApplicationUpdateActionsWT(applicationData, tenantId) });
};

export default useWTApplicationAction;
