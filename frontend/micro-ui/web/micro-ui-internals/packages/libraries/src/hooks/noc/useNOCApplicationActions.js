import { useMutation } from "@tanstack/react-query";
import ApplicationUpdateActions from "../../services/molecules/NOC/ApplicationUpdateActions";

const useNOCApplicationActions = (tenantId) => {
  return useMutation({ mutationFn: (applicationData) => ApplicationUpdateActions(applicationData, tenantId) });
};

export default useNOCApplicationActions;