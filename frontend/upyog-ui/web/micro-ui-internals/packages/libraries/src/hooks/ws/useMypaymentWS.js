import { useQuery, useQueryClient } from "@tanstack/react-query";

export const useMypaymentWS = ({ tenantId, filters, BusinessService = "WS", searchedFrom = "" }, config = {}) => {
  const client = useQueryClient();
  const args = tenantId ? { tenantId, filters, BusinessService } : { filters, BusinessService };

  const { isLoading, error, data, isSuccess } = useQuery({ queryKey: ["WSSearchList", tenantId, filters, BusinessService], queryFn: () => Digit.WSService.paymentsearch(args),
    ...config }
  );

  return { isLoading, error, data, isSuccess, revalidate: () => client.invalidateQueries({ queryKey: ["WSSearchList", tenantId, filters, auth] }) };

};
export default useMypaymentWS;
