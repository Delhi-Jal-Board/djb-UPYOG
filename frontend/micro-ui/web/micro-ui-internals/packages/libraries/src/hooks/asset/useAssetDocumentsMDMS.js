import { MdmsService } from "../../services/elements/MDMS";
import { useQuery } from "@tanstack/react-query";

const useAssetDocumentsMDMS = (tenantId, moduleCode, type, config = {}) => {



  const useAssetDocumentsRequiredScreen = () => {
    return useQuery({ queryKey: ["AST_DOCUMENT_REQ_SCREEN"], queryFn: () => MdmsService.getAssetDocuments(tenantId, moduleCode), ...config });
  };



  const _default = () => {
    return useQuery({ queryKey: [tenantId, moduleCode, type], queryFn: () => MdmsService.getMultipleTypes(tenantId, moduleCode, type), ...config });
  };

  switch (type) {

    case "Documents":
      return useAssetDocumentsRequiredScreen();

    default:
      return _default();
  }
};

export default useAssetDocumentsMDMS;
