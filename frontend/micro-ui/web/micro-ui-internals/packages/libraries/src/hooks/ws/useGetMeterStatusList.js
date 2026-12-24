import { useQuery } from "@tanstack/react-query";

const useGetMeterStatusList = (tenantId) => {
    return useQuery({ queryKey: ["getMeterStatus", tenantId], queryFn: () => Digit.MDMSService.getMeterStatusType(tenantId) });
  };

export default useGetMeterStatusList;