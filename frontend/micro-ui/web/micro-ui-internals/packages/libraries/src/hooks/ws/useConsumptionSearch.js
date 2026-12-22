import { useQuery } from "@tanstack/react-query";
import { WSService } from "../../services/elements/WS";


const useConsumptionSearch = ({ tenantId, filters = {}, BusinessService = "WS", t }, config = {}) => {
  const { isLoading, error, data, isSuccess } = useQuery({ queryKey: ['WS_SEARCH', tenantId, filters, BusinessService], queryFn: async () => await WSService.consumptionSearch({ tenantId, filters: { ...filters }, businessService: BusinessService }), ...
    config });
  return { isLoading, error, data, isSuccess };
};

export default useConsumptionSearch;
