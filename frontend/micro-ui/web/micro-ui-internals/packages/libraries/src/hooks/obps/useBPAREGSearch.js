import { useQuery, useQueryClient } from "@tanstack/react-query";

const useBPAREGSearch = (tenantId, filters, params, config = {}) => {
  const client = useQueryClient();

  return { ...useQuery({ queryKey: ['BPA_REG_SEARCH', tenantId, filters, params], queryFn: () => Digit.OBPSService.BPAREGSearch(tenantId, filters, params), ...config }), revalidate: () => client.removeQueries({ queryKey: ['BPA_REG_SEARCH', tenantId, filters] }) };
};

export default useBPAREGSearch;
