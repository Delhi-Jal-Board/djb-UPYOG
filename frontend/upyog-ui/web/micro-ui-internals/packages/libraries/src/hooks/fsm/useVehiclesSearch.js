import { useQuery } from "@tanstack/react-query";
import { FSMService } from "../../services/elements/FSM";

const useVehiclesSearch = (args) => {
  const { tenantId, filters, config } = args;
  return useQuery({ queryKey: ["FSM_VEICLES_SEARCH", filters], queryFn: () => FSMService.vehiclesSearch(tenantId, filters), ...config });
};

export default useVehiclesSearch;
