import { useQuery, useMutation } from "@tanstack/react-query";

import { ADSServices } from "../../services/elements/ADS"

/*Custom hook  for managing demand estimation actions
 * (either creation or updating) through ADS services*/

const useADSDemandEstimation =  (tenantId, type = true) => {
  
  if (type) {
   
    return useMutation({ mutationFn: (data) => 
      ADSServices.estimateCreate(data, tenantId) });
    
  } 
  else {
    return useMutation({ mutationFn: (data) => ADSServices.update(data, tenantId) });
  }
};
export default useADSDemandEstimation;
