import { useQuery } from "@tanstack/react-query";
import { MdmsService } from "../../services/elements/MDMS";

const useMCollectMDMS = (tenantId, moduleCode, type, filter, config = {}) => {
  const useMCollectBillingService = () => {
    return useQuery({ queryKey: ["MCOLLECT_BILLING_SERVICE"], queryFn: () => MdmsService.getMCollectBillingService(tenantId, moduleCode, type, filter), ...config });
  };
  const useMCollectApplcationStatus = () => {
    return useQuery({ queryKey: ["MCOLLECT_APPLICATION_STATUS"], queryFn: () => MdmsService.getMCollectApplcationStatus(tenantId, moduleCode, type, filter), ...config });
  };

  switch (type) {
    case "BusinessService":
      return useMCollectBillingService();
    case "applicationStatus":
      return useMCollectApplcationStatus();
    default:
      return null;
  }
};

export default useMCollectMDMS;
