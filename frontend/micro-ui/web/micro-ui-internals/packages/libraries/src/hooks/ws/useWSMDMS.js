import { useQuery } from "@tanstack/react-query";
import { MdmsService } from "../../services/elements/MDMS";

const useWSMDMS = (tenantId, moduleCode, type, config = {}, payload = []) => {
  const queryConfig = { staleTime: Infinity, ...config };
  const useDocumentMapping = () => {
    return useQuery({ queryKey: Array.isArray('DOCUMENT_MAPPING') ? 'DOCUMENT_MAPPING' : ['DOCUMENT_MAPPING'], queryFn: () => MdmsService.getDocumentTypes(tenantId, moduleCode, type), ...queryConfig });
  }
  const useTradeTypetoRoleMapping = () => {
    return useQuery({ queryKey: Array.isArray('ROLE_DOCUMENT_MAPPING') ? 'ROLE_DOCUMENT_MAPPING' : ['ROLE_DOCUMENT_MAPPING'], queryFn: () => MdmsService.getTradeTypeRoleTypes(tenantId, moduleCode, type), ...queryConfig });
  }
  const useTaxHeadMasterMapping = () => {
    return useQuery({ queryKey: Array.isArray("TAX_HEAD_MASTER") ? "TAX_HEAD_MASTER" : ["TAX_HEAD_MASTER"], queryFn: ()=> MdmsService.getWSTaxHeadMaster(tenantId, moduleCode, type), ...queryConfig })
  }
  const _default = () => {
    return useQuery({ queryKey: [tenantId, moduleCode, type], queryFn: () => MdmsService.getMultipleTypes(tenantId, moduleCode, type), ...config });
  };

  switch (type) {
    case "DocumentTypes":
      return useDocumentMapping();
    case "TradeTypetoRoleMapping":
      return useTradeTypetoRoleMapping();
    case "TaxHeadMaster":
      return useTaxHeadMasterMapping()
    default:
      return _default();
  }
}

export default useWSMDMS; 