import { useQuery } from "@tanstack/react-query";
import { Search } from "../../services/molecules/OBPS/Search";

const useNocDetails = (tenantId, filters, config) => {
  return useQuery({ queryKey: ["OBPS_NOCDETAILSs", filters], queryFn: () => Search.NOCDetails(tenantId, filters), ...config });
};

export default useNocDetails;
