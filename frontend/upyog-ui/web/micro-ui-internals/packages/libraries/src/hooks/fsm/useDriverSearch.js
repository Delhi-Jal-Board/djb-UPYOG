import { useQuery } from "@tanstack/react-query";
import { FSMService } from "../../services/elements/FSM";

const useDriverSearch = (args) => {
  const { tenantId, filters, config } = args;
  return useQuery({ queryKey: ["FSM_DRIVER_SEARCH", filters], queryFn: () => FSMService.driverSearch(tenantId, filters), ...config });
};

export default useDriverSearch;
