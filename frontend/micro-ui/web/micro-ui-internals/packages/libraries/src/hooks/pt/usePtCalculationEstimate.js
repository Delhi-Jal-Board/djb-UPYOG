import { PTService } from "../../services/elements/PT";
import { useMutation } from "@tanstack/react-query";

const usePtCalculationEstimate = (tenantId, config = {}) => {
  return useMutation({ mutationFn: (data) => PTService.ptCalculationEstimate(data, tenantId) });
};

export default usePtCalculationEstimate;
