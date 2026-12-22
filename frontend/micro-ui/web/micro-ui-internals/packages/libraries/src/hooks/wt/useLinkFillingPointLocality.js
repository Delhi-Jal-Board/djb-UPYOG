import { useMutation } from "@tanstack/react-query";
import { WTService } from "../../services/elements/WT";

export const useLinkFillingPointLocality = (tenantId) => {
  return useMutation({ mutationFn: (data) => WTService.CreateFillPointLocality(data, tenantId) });
};

export default useLinkFillingPointLocality;
