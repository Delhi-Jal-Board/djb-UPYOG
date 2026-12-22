import { useQuery } from "@tanstack/react-query";
import { WSService } from "../../services/elements/WS";

const useOldValue = ({ tenantId, filters, businessService }, config = {}) => {
  const bService = businessService === "WATER" || businessService === "WS" ? "WS" : "SW";
  return useQuery({ queryKey:
    ["WS_WATER_SEARCH", tenantId, filters, bService], queryFn:
    async () => await WSService.search({ tenantId, filters, businessService: bService }),

    ...config }

  );
};

export default useOldValue;
