import { useQuery } from "@tanstack/react-query";
import { MdmsService } from "../../services/elements/MDMS";

const useAssetType = (tenantId, moduleCode, type, config = {}) => {
  const useAssetsecond = () => {
    return useQuery({ queryKey: ["ASSET_PARENT_CATEGORY"], queryFn: () => MdmsService.AssetTypeParent(tenantId, moduleCode, type), ...config });
  };


  switch (type) {
    case "assetParentCategory":
      return useAssetsecond();
    default:
      return null;
  }
};



export default useAssetType;
