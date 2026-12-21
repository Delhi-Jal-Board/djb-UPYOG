import { useQuery } from "@tanstack/react-query";

const useBPADetailsPage = (tenantId, filters, config) => {
  return useQuery({ queryKey: ['BPA_DETAILS_PAGE', filters, tenantId], queryFn: () => Digit.OBPSService.BPADetailsPage(tenantId, filters), ...config });
};

export default useBPADetailsPage;
