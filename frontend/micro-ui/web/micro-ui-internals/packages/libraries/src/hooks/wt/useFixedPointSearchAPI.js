import { useQuery, useQueryClient } from "@tanstack/react-query";

const useFixedPointSearchAPI = ({ tenantId, filters, auth }, config = {}) => {
  const client = useQueryClient();

  const args = tenantId ? { tenantId, filters, auth } : { filters, auth };

  const { isLoading, error, data, isSuccess, refetch } = useQuery({
    queryKey: ["wtFixedPointSearchList", tenantId, filters, auth],
    queryFn: () => Digit.WTService.SearchFixedPoint(args),
    select: (data) => data,
    ...config,
  });

  return {
    isLoading,
    error,
    data,
    isSuccess,
    refetch,
    revalidate: () =>
      client.invalidateQueries({
        queryKey: ["wtFixedPointSearchList", tenantId, filters, auth],
      }),
  };
};

export default useFixedPointSearchAPI;