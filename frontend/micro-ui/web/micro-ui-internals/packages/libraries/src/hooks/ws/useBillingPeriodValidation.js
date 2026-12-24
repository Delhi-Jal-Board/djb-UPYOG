import { useQuery } from "@tanstack/react-query";

const useGetBillingPeriodValidation = (tenantId) => {
    return useQuery({ queryKey: ["getBillingPeriod", tenantId], queryFn: () => Digit.MDMSService.getBillingPeriod(tenantId) });
  };

export default useGetBillingPeriodValidation;