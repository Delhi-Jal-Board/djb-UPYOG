import { Search } from "../../services/molecules/FSM/Search";
import { useQuery } from "@tanstack/react-query";

const useSearch = (tenantId, filters, config = {}) => {
  return useQuery({ queryKey: ["FSM_CITIZEN_SEARCH", filters], queryFn: () => Search.application(tenantId, filters), ...config });
};

export default useSearch;
