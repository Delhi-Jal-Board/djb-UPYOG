import { FSMService } from "../../services/elements/FSM";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const useApplicationAudit = (tenantId, filters) => {
  const client = useQueryClient();
  const query = useQuery({ queryKey: ["FSM_APPLICATION_AUDIT", filters], queryFn: () => FSMService.audit(tenantId, filters) });
  return { ...query, revalidate: () => client.invalidateQueries({ queryKey: ["FSM_APPLICATION_AUDIT", filters] }) };
};

export default useApplicationAudit;
