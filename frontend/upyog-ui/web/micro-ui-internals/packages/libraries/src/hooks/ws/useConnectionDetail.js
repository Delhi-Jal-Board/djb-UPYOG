import { WSSearch } from "../../services/molecules/WS/Search";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const useConnectionDetail = (t, tenantId, connectionNumber, serviceType, config = {}) => {
  const client = useQueryClient();
  const { isLoading, error, data, isSuccess } = useQuery({ queryKey:
    ["APPLICATION_WS_SEARCH", "WNS_SEARCH", connectionNumber, serviceType, config], queryFn:
    () => WSSearch.connectionDetails(t, tenantId, connectionNumber, serviceType), ...
    config }
  );
  return {
    isLoading,
    error,
    data,
    isSuccess,
    revalidate: () => client.invalidateQueries({ queryKey: ["APPLICATION_WS_SEARCH", "WNS_SEARCH", connectionNumber, serviceType] })
  };
};

export default useConnectionDetail;
