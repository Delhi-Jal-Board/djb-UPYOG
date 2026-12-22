import { useQuery } from "@tanstack/react-query";
import { FSMService } from "../../services/elements/FSM";

const useSupervisorSearch = (tenantId, filters, config = {}) => {
  return useQuery({ queryKey: ["FSM_SUPERVISOR_SEARCH", filters], queryFn: () => FSMService.supervisorSearch(tenantId, filters), ...config });
};

export default useSupervisorSearch;
