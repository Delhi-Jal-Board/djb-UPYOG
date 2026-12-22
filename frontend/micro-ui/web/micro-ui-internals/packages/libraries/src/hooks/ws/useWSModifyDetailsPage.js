import { WSSearch } from "../../services/molecules/WS/Search";
import { useQuery } from "@tanstack/react-query";

const useWSModifyDetailsPage = (t, tenantId, applicationNumber, serviceType, userInfo, config = {}) => {
  return useQuery({ queryKey:
    ["APPLICATION_WS_SEARCH", "WNS_SEARCH", applicationNumber, serviceType, userInfo, config], queryFn:
    () => WSSearch.modifyApplicationDetails(t, tenantId, applicationNumber, serviceType, userInfo),
    ...config }
  );
};

export default useWSModifyDetailsPage;
