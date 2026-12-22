import { useQuery } from "@tanstack/react-query";
import DriverDetails from "../../services/molecules/FSM/DriverDetails";

const useDriverDetails = (tenantId, filters, config = {}) => {
  return useQuery({ queryKey: ["DRIVER_SEARCH", filters], queryFn: () => DriverDetails(tenantId, filters), ...config });
};

export default useDriverDetails;
