import { useMutation } from "@tanstack/react-query";
import { MTService } from "../../services/elements/MT";
export const useMobileToiletCreateAPI = (tenantId, type = true) => {
  return useMutation({
    mutationFn: (data) => (type ? MTService.create(data, tenantId) : MTService.update(data, tenantId)),
  });
};

export default useMobileToiletCreateAPI;
