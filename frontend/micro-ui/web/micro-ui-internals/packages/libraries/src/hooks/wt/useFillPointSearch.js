import { useQuery, useQueryClient } from "@tanstack/react-query";

const useFillPointSearch = ({ tenantId, filters, auth }, config = {}) => {
  const client = useQueryClient();

  const args = tenantId ? { tenantId, filters, auth } : { filters, auth };

  const defaultSelect = (data) => {
    return data;
  };

  const queryKey = ["wtFillPointSearchList", tenantId, filters, auth];
  const { isLoading, error, data, isSuccess, refetch } = useQuery({
    queryKey,
    queryFn: () => Digit.WTService.SearchFillPoint(args),
    select: defaultSelect,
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

export default useFillPointSearch;
