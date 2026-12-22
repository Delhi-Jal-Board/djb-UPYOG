import { useMutation } from "@tanstack/react-query";
import { WTService } from "../../services/elements/WT";

export const useUpdateFillingPointLocality = (tenantId) => {
  return useMutation({ mutationFn: (data) => WTService.UpdateFillPointLocality(data, tenantId) });
};

export default useUpdateFillingPointLocality;
