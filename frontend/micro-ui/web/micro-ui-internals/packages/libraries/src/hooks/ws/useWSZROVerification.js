import { useQuery, useQueryClient } from "@tanstack/react-query";
import { WSService } from "../../services/elements/WS";

const useWSZROVerification = ({ tenantId, filters, config = {} }) => {
  const queryClient = useQueryClient();
  const queryKey = ["WS_ZRO_VERIFICATION", tenantId, filters];

  const { isLoading, data, isError, isFetching } = useQuery(
    { queryKey: Array.isArray(queryKey) ? queryKey : [queryKey], queryFn: () => WSService.searchZROVerification({ tenantId, ...filters }), ...config,
      select: (data) => (config.select ? config.select(data) : data?.cases), }
  );

  return {
    isLoading,
    isFetching,
    data,
    isError,
    revalidate: () => queryClient.invalidateQueries({ queryKey: Array.isArray(queryKey) ? queryKey : [queryKey] }),
  };
};

export default useWSZROVerification;
