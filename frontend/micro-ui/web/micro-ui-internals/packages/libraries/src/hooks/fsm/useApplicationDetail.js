import { Search } from "../../services/molecules/FSM/Search";
import { useQuery } from "@tanstack/react-query";

const useApplicationDetail = (t, tenantId, applicationNos, config = {}, userType) => {
  return useQuery({ queryKey: ["FSM_CITIZEN_SEARCH", applicationNos, userType], queryFn: () => Search.applicationDetails(t, tenantId, applicationNos, userType), ...config });
};

export default useApplicationDetail;
