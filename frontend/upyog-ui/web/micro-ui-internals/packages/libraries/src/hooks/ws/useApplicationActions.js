import { useMutation } from "@tanstack/react-query";
import ApplicationUpdateActions from "../../services/molecules/WS/ApplicationUpdateActions";

const useApplicationActions = (businessService) => {
  return useMutation({ mutationFn: (applicationData) => ApplicationUpdateActions(applicationData, businessService) });
};

export default useApplicationActions;
