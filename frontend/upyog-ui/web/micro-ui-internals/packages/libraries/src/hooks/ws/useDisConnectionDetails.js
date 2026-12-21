import { WSSearch } from "../../services/molecules/WS/Search";
import { useQuery } from "@tanstack/react-query";

const useDisConnectionDetails = (t, tenantId, applicationNumber, serviceType, config = {}) => {
  return useQuery({ queryKey:
    ["APPLICATION_WS_SEARCH", "WNS_SEARCH", applicationNumber, serviceType, config], queryFn:
    () => WSSearch.disConnectionDetails(t, tenantId, applicationNumber, serviceType),
    ...config }
  );
};

export default useDisConnectionDetails;
