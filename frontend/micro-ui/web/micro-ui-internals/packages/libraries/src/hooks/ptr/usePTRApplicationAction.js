import { useMutation } from "@tanstack/react-query";
// import ApplicationUpdateActionsPTR from "../../services/molecules/PTR/ApplicationUpdateActionsPTR";
import ApplicationUpdateActionsPTR from "../../services/molecules/PTR/ApplicationUpdateActionsPTR"

const usePTRApplicationAction = (tenantId) => {
  
  return useMutation({ mutationFn: (applicationData) => ApplicationUpdateActionsPTR(applicationData, tenantId) });
};

// console.log("hjdfhj", applicationData)

export default usePTRApplicationAction;
