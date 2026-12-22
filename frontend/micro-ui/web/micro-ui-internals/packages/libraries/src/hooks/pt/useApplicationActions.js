import { useMutation } from "@tanstack/react-query";
import ApplicationUpdateActions from "../../services/molecules/PT/ApplicationUpdateActions";

const useApplicationActions = (tenantId) => {
  return useMutation({ mutationFn: (applicationData) => ApplicationUpdateActions(applicationData, tenantId) });
};

export default useApplicationActions;
