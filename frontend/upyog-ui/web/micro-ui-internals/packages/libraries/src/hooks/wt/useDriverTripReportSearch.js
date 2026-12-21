import { useQuery, useQueryClient } from "@tanstack/react-query";

const useDriverTripReportSearch = ({ tenantId, filters, auth }, config = {}) => {
  const client = useQueryClient();

  const args = tenantId ? { tenantId, filters, auth } : { filters, auth };

  const queryKey = ["driverTripReportSearch", tenantId, filters, auth];
  const { isLoading, error, data, isSuccess, refetch } = useQuery({
    queryKey,
    queryFn: () => Digit.WTService.driverTripReportSearch(args),
    ...config,
  });

  return {
    isLoading,
    error,
    data,
    isSuccess,
    refetch,
    revalidate: () => client.invalidateQueries({ queryKey }),
  };
};

export default useDriverTripReportSearch;
