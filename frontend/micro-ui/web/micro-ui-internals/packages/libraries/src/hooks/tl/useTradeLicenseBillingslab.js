import { useQuery, useQueryClient } from "@tanstack/react-query";


const useTradeLicenseBillingslab = ({ tenantId, filters, auth }, config = {}) => {
  const client = useQueryClient();
  const args = tenantId ? { tenantId, filters, auth } : { filters, auth };
  const { isLoading, error, data } = useQuery({ queryKey: ["TLbillingSlabSerach", tenantId, filters], queryFn: () => Digit.TLService.billingslab(args), ...config });
  return { isLoading, error, data, revalidate: () => client.invalidateQueries({ queryKey: ["TLbillingSlabSerach", tenantId, filters] }) };
};

export default useTradeLicenseBillingslab;
