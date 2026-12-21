import { useQuery } from "@tanstack/react-query";
import { FSMService } from "../../services/elements/FSM";

const useVendorSearch = (args) => {
  const { tenantId, filters, config } = args;
  return useQuery({ queryKey: ["FSM_VENDOR_SEARCH", filters], queryFn: () => FSMService.vendorSearch(tenantId, filters), ...config });
};

export default useVendorSearch;
