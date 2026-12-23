import { useMutation } from "@tanstack/react-query";
import ApplicationUpdateActions from "../../services/molecules/OBPS/ApplicationUpdateActions";

const useApplicationActions = (tenantId) => {
  return useMutation({ mutationFn: (applicationData) => ApplicationUpdateActions(applicationData, tenantId) });
};

export default useApplicationActions;
