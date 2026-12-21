import { useQuery } from "@tanstack/react-query";
import { FSMService } from "../../services/elements/FSM";

const useVendorDetail = (filters = {}, config = {}) => {
  const tenantId = Digit.ULBService.getCurrentTenantId();
  const { uuid } = Digit.UserService.getUser().info;
  return useQuery({ queryKey: ["FSM_VENDOR_SEARCH", filters], queryFn: () => FSMService.vendorSearch(tenantId, { ...filters, ownerIds: uuid }), ...config });
};

export default useVendorDetail;
