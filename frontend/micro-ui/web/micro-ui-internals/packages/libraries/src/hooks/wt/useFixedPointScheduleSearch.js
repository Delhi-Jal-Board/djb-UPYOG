import { useQuery } from "@tanstack/react-query";
import { WTService } from "../../services/elements/WT";

const useFixedPointScheduleSearch = (tenantId, filters, config = {}) => {
  return useQuery({
    queryKey: ["FIXED_POINT_SCHEDULE_SEARCH", tenantId, filters],
    queryFn: () => WTService.SearchFixedPointSchedule({ tenantId, filters }),
    ...config,
  });
};

export default useFixedPointScheduleSearch;
