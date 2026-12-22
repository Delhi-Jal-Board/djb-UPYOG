import { useMutation } from "@tanstack/react-query";
import { WTService } from "../../services/elements/WT";

export const useUpdateFixedPointSchedule = (tenantId) => {
  return useMutation({ mutationFn: (data) => WTService.UpdateFixedPointSchedule(data, tenantId) });
};

export default useUpdateFixedPointSchedule;
