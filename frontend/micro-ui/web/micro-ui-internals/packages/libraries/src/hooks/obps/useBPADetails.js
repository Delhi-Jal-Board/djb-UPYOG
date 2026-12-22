import { useQuery } from "@tanstack/react-query";
import { Search } from "../../services/molecules/OBPS/Search";

const useBPADetails = (tenantId, filters, config) => {
  return useQuery({ queryKey: ["OBPS_BPADETAILS", filters], queryFn: () => Search.BPADetails(tenantId, filters), ...config });
};

export default useBPADetails;
