import { useQuery } from "@tanstack/react-query";
import { MdmsService } from "../../services/elements/MDMS";

const useAssetSubType = (tenantId, moduleCode, type, config = {}) => {
  const useAssetthird = () => {
    return useQuery({ queryKey: ["ASSET_SUB_PARENT_CATEGORY"], queryFn: () => MdmsService.AssetSubTypeParent(tenantId, moduleCode, type), ...config });
  };


  switch (type) {
    case "assetCategory":
      return useAssetthird();
    default:
      return null;
  }
};



export default useAssetSubType;
