import { useQuery, useQueryClient } from "@tanstack/react-query";

const usePropertyPayment = ({ tenantId, consumerCodes }) => {
  const client = useQueryClient();
  const { isLoading, error, data } = useQuery({ queryKey:
    ["propertyPaymentList", tenantId, consumerCodes], queryFn:
    () => Digit.PTService.fetchPaymentDetails({ tenantId, consumerCodes }) }

  );
  return { isLoading, error, data, revalidate: () => client.invalidateQueries({ queryKey: ["propertyPaymentList", tenantId, consumerCodes] }) };
};

export default usePropertyPayment;
