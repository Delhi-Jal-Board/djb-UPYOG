import { WSSearch } from "../../services/molecules/WS/Search";
import { useQuery } from "@tanstack/react-query";

const useWSApplicationDetailsBillAmendment = (t, tenantId, applicationNumber, serviceType, config = {}) => {
  return useQuery({ queryKey:
    ["APPLICATION_WS_SEARCH", "WNS_SEARCH", tenantId, applicationNumber, serviceType], queryFn:
    () => WSSearch.applicationDetailsBillAmendment(t, tenantId, applicationNumber, serviceType), ...
    config }
  );
};

export default useWSApplicationDetailsBillAmendment;
