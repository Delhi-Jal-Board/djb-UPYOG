import { useQuery } from "@tanstack/react-query";
import { MdmsService } from "../../services/elements/MDMS";

const useAssetparentSubType = (tenantId, moduleCode, type, config = {}) => {
  const useAssetparentsubsub = () => {
    return useQuery({ queryKey: ["AST_PARENT_SUB_TYPE"], queryFn: () => MdmsService.AST_PARENT(tenantId, moduleCode, type), ...config });
  };


  switch (type) {
    case "assetSubCategory":
      return useAssetparentsubsub();
    default:
      return null;
  }
};



export default useAssetparentSubType;
