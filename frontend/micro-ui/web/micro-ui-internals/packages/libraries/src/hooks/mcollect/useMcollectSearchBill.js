import { useQuery, useQueryClient } from "@tanstack/react-query";

const useMcollectSearchBill = ({ tenantId, filters }, config = {}) => {
  const client = useQueryClient();
  const args = tenantId ? { tenantId, filters } : { filters };
  const { isLoading, error, data } = useQuery({ queryKey: ["billSearchList", tenantId, filters], queryFn: () => Digit.MCollectService.search_bill(args), ...config });
  return { isLoading, error, data, revalidate: () => client.invalidateQueries({ queryKey: ["billSearchList", tenantId, filters] }) };
};

export default useMcollectSearchBill;
