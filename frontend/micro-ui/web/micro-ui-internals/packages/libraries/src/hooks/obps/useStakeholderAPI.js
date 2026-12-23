import { OBPSService } from "../../services/elements/OBPS";
import { useMutation } from "@tanstack/react-query";

const useStakeholderAPI = (tenantId, type = false) => {
      return useMutation({ mutationFn: (data) => OBPSService.BPAREGupdate(data, tenantId) });  
  };

  export default useStakeholderAPI;