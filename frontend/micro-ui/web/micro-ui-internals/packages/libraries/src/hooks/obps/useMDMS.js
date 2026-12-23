import { useQuery } from "@tanstack/react-query";
import { MdmsService } from "../../services/elements/MDMS";

const useMDMS = (tenantId, moduleCode, type, config = {}, payload = []) => {
  const queryConfig = { staleTime: Infinity, ...config };
  const useDocumentMapping = () => {
    return useQuery({ queryKey: ["DOCUMENT_MAPPING"], queryFn: () => MdmsService.getDocumentTypes(tenantId, moduleCode, type), ...queryConfig });
  };
  const useTradeTypetoRoleMapping = () => {
    return useQuery({ queryKey: ["ROLE_DOCUMENT_MAPPING"], queryFn: () => MdmsService.getTradeTypeRoleTypes(tenantId, moduleCode, type), ...queryConfig });
  };
  const _default = () => {
    return useQuery({ queryKey: [tenantId, moduleCode, type], queryFn: () => MdmsService.getMultipleTypes(tenantId, moduleCode, type), ...config });
  };

  switch (type) {
    case "DocumentTypes":
      return useDocumentMapping();
    case "TradeTypetoRoleMapping":
      return useTradeTypetoRoleMapping();
    default:
      return _default();
  }
};

export default useMDMS;
