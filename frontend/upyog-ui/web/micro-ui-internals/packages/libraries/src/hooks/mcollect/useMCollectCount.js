import { useQuery, useQueryClient } from "@tanstack/react-query";

const useMCollectCount = (tenantId, config = {}) => {
  return useQuery({ queryKey: ["MCOLLECT_COUNT", tenantId], queryFn: () => Digit.MCollectService.count(tenantId), ...config });
};

export default useMCollectCount;
