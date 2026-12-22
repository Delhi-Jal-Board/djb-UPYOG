import { useMutation } from "@tanstack/react-query";
import { WTService } from "../../services/elements/WT";

export const useUpdateFillPoint = (tenantId) => {
  return useMutation({ mutationFn: (data) => WTService.updateFillPoint(data, tenantId) });
};

export default useUpdateFillPoint;
