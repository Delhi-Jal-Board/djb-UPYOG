import { useMutation } from "@tanstack/react-query";
import { WTService } from "../../services/elements/WT";

export const useCreateFixedPointSchedule = (tenantId) => {
  return useMutation({ mutationFn: (data) => WTService.CreateFixedPointSchedule(data, tenantId) });
};

export default useCreateFixedPointSchedule;
