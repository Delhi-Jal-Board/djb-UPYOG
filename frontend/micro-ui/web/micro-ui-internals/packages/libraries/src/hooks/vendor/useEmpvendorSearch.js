import { useQuery } from "@tanstack/react-query";
import { VendorService } from "../../services/elements/EmpVendor";



const useEmpvendorSearch = (args) => {
  const { tenantId, filters, config } = args;
  return useQuery({ queryKey: ["EMP_VENDOR_SEARCH", filters], queryFn: () => VendorService.vendorSearch(tenantId, filters), ...config });
};

export default useEmpvendorSearch;
