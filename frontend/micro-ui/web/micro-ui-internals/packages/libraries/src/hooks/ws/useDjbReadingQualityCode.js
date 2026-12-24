import { useQuery } from "@tanstack/react-query";

const useDjbReadingQualityCodeList = (tenantId) => {
    return useQuery({ queryKey: ["DJBReadingQualityCode", tenantId], queryFn: () => Digit.MDMSService.getDJBReadingQualityCodeType(tenantId) });
  };

export default useDjbReadingQualityCodeList;
