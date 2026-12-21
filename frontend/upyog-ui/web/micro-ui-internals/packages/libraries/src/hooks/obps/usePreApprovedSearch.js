import { useQuery } from "@tanstack/react-query";
import { Search } from "../../services/molecules/OBPS/Search";

const usePreApprovedSearch = (filters, config, key = "OBPS_PREAPPROVESEARCH") => {

  return useQuery({ queryKey: [key, filters], queryFn: async () => {
      // const preApproveData = await Search.scrutinyDetails(filters, undefined, true);
      return Search.preApproveData(filters, true);
    }, ...config });
};

export default usePreApprovedSearch;
