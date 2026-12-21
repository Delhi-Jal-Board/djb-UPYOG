import { useQuery } from "@tanstack/react-query";
import { FSMService } from "../../services/elements/FSM";

const useAdvanceBalanceCalulation = ({ tenantId, filters }) => {
  return useQuery({ queryKey: ["ADVANCE_BALANCE_CALCULATION", tenantId, filters], queryFn: async () => await FSMService.advanceBalanceCalculate({ tenantId, filters }) });
};
export default useAdvanceBalanceCalulation;
