import { useQuery, useMutation } from "@tanstack/react-query";

import { ASSETService } from "../../services/elements/ASSET"



export const useEditUpdateAPI = (tenantId, type = true) => {
  if (type) {
    return useMutation({ mutationFn: (data) => ASSETService.update(data, tenantId) });
  } 
  else {
    return useMutation({ mutationFn: (data) => ASSETService.create(data, tenantId) });
  }
};

export default useEditUpdateAPI;
