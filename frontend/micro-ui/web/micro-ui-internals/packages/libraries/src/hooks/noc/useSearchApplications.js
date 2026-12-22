import { NOCSearch } from "../../services/molecules/NOC/Search";
import { useQuery } from "@tanstack/react-query";

const useNOCSearchApplication = (tenantId, filters, config = {}) => {
  return useQuery({ queryKey:
    ["APPLICATION_SEARCH", "NOC_SEARCH", tenantId, ...Object.entries(filters)], queryFn:
    () => NOCSearch.all(tenantId, filters), ...
    config }
  );
};

export default useNOCSearchApplication;
