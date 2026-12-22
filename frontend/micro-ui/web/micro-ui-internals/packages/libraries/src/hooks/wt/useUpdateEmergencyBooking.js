import { useMutation } from "@tanstack/react-query";
import { WTService } from "../../services/elements/WT";

export const useUpdateEmergencyBooking = (tenantId) => {
  return useMutation({ mutationFn: (data) => WTService.updateEmergency(data, tenantId) });
};

export default useUpdateEmergencyBooking;
