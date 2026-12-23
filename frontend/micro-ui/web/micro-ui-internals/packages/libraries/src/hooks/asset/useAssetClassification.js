import { useQuery } from "@tanstack/react-query";
import { MdmsService } from "../../services/elements/MDMS";

const useAssetClassification = (tenantId, moduleCode, type, config = {}) => {
  const useAsset = () => {
    return useQuery({ queryKey: ["A_CLASSIFICATION_TYPE"], queryFn: () => MdmsService.Asset_Classification(tenantId, moduleCode, type), ...config });
  };


  switch (type) {
    case "assetClassification":
      return useAsset();
    default:
      return null;
  }
};



export default useAssetClassification;
