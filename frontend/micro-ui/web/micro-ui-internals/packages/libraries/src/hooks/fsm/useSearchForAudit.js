import { FSMService } from "../../services/elements/FSM";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const useSearchForAuditData = (tenantId, filters, options = {}) => {
  const client = useQueryClient();
  const query = useQuery({ queryKey: ["FSM_APPLICATION_AUDIT", filters], queryFn: () => FSMService.search(tenantId, filters), ...options });
  return { ...query, revalidate: () => client.invalidateQueries({ queryKey: ["FSM_APPLICATION_AUDIT", filters] }) };
};

export default useSearchForAuditData;
