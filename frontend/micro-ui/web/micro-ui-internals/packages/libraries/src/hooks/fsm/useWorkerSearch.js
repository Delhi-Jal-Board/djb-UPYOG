import { useQuery } from "@tanstack/react-query";
import { FSMService } from "../../services/elements/FSM";

const useWorkerSearch = (args) => {
  const { tenantId, params, details, config } = args;
  console.log(tenantId, params, details, "sssss");
  return useQuery({ queryKey: ["FSM_WORKER_SEARCH", details], queryFn: () => FSMService.workerSearch({ tenantId, params, details }), ...config });
};

export default useWorkerSearch;
