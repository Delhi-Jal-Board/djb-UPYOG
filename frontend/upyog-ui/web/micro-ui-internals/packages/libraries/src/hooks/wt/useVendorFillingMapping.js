import { useMutation, useQueryClient } from "@tanstack/react-query";
import { WTService } from "../../services/elements/WT";

const useVendorFillingMapping = (tenantId, config = {}) => {
  const queryClient = useQueryClient();
  return useMutation((details) => WTService.fixedFillingMapping(details, tenantId), {
    ...config,
    onSuccess: () => {
      queryClient.invalidateQueries(["FIXED_POINT_SEARCH", tenantId]);
    },
  });
};

export default useVendorFillingMapping;
