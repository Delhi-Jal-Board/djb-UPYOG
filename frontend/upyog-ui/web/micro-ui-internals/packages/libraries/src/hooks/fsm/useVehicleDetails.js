import { useQuery } from "@tanstack/react-query";
import VehicleDetails from "../../services/molecules/FSM/VehicleDetails";

const useVehicleDetails = (tenantId, filters, config = {}) => {
  return useQuery({ queryKey: ["VEHICLE_SEARCH", filters], queryFn: () => VehicleDetails(tenantId, filters), ...config });
};

export default useVehicleDetails;
