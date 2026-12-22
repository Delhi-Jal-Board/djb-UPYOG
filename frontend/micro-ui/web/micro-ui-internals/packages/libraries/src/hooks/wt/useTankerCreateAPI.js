import { useMutation } from "@tanstack/react-query";
import { WTService } from "../../services/elements/WT";


export const useTankerCreateAPI = (tenantId, type = true) => {
  return useMutation({
    mutationFn: (data) => (type ? WTService.create(data, tenantId) : WTService.update(data, tenantId)),
  });
};

export default useTankerCreateAPI;
