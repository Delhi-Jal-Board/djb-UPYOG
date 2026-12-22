// import { MdmsService } from "../../services/elements/MDMS";
import { MdmsService } from "../../services/elements/MDMS";
import { useQuery } from "@tanstack/react-query";

const usePropertyMDMS = (tenantId, moduleCode, type, config = {}) => {
  const usePropertyOwnerType = () => {
    return useQuery({ queryKey: ["PT_OWNERSHIP_CATEGORY"], queryFn: () => MdmsService.getPropertyOwnerType(tenantId, moduleCode, type), ...config });
  };
  const usePropertyOwnerShipCategory = () => {
    return useQuery({ queryKey: ["PT_OWNER_TYPE"], queryFn: () => MdmsService.getPropertyOwnerShipCategory(tenantId, moduleCode, type), ...config });
  };
  const useSubOwnerShipCategory = () => {
    return useQuery({ queryKey: ["PT_SUB_OWNERSHIP_CATEGORY"], queryFn: () => MdmsService.getPropertySubOwnerShipCategory(tenantId, moduleCode, type), ...config });
  };
  const useDocumentRequiredScreen = () => {
    return useQuery({ queryKey: ["PT_DOCUMENT_REQ_SCREEN"], queryFn: () => MdmsService.getDocumentRequiredScreen(tenantId, moduleCode), ...config });
  };
  const useUsageCategory = () => {
    return useQuery({ queryKey: ["PT_USAGE_CATEGORY"], queryFn: () => MdmsService.getUsageCategory(tenantId, moduleCode, type), ...config });
  };
  const usePTPropertyType = () => {
    return useQuery({ queryKey: ["PT_PROPERTY_TYPE"], queryFn: () => MdmsService.getPTPropertyType(tenantId, moduleCode, type), ...config });
  };
  const usePropertyCategory = () => {
    return useQuery({ queryKey: ["PT_PROPERTY_CATEGORY"], queryFn: () => MdmsService.getPropertyCategory(tenantId, moduleCode, type), ...config });
  };
  const useRentalDetails = () => {
    return useQuery({ queryKey: ["PT_RENTAL_DETAILS"], queryFn: () => MdmsService.getRentalDetails(tenantId, moduleCode), ...config });
  };
  const useChargeSlabs = () => {
    return useQuery({ queryKey: ["PT_RENTAL_DETAILS"], queryFn: () => MdmsService.getChargeSlabs(tenantId, moduleCode), ...config });
  };
  const useFloorList = () => {
    return useQuery({ queryKey: ["PT_FLOOR_LIST"], queryFn: () => MdmsService.getFloorList(tenantId, moduleCode), ...config });
  };
  const useMapConfig = () => {
    return useQuery({ queryKey: ["PT_MAP_CONFIG"], queryFn: () => MdmsService.getMapConfig(tenantId, moduleCode), ...config });
  };

  const useNoOfFloors = () => {
    return useQuery({ queryKey: ["PT_NO_OF_FLOORS"], queryFn: () => MdmsService.getNoOfFloors(tenantId, moduleCode), ...config });
  };

  const usePropertyNewUsageType = () => {
    return useQuery({ queryKey: ["PT_NEW_USAGE_TYPE"], queryFn: () => MdmsService.getPropertyNewUsageType(tenantId, moduleCode), ...config });
  };

  const usePropertyNewType = () => {
    return useQuery({ queryKey: ["PT_NEW_PROPERTY_TYPE"], queryFn: () => MdmsService.getPropertyNewPropertyType(tenantId, moduleCode), ...config });
  };

  const PropertyToUsageMapping = () => {
    return useQuery({ queryKey: ["PT_PROPERTY_TO_USAGE_MAPPING"], queryFn: () => MdmsService.getPropertyToUsageMapping(tenantId, moduleCode), ...config });
  };

  const PropertyType2 = () => {
    return useQuery({ queryKey: ["PT_PROPERTY_TYPE2"], queryFn: () => MdmsService.getPropertyTypeVersion2(tenantId, moduleCode), ...config });
  };

  const _default = () => {
    return useQuery({ queryKey: [tenantId, moduleCode, type], queryFn: () => MdmsService.getMultipleTypes(tenantId, moduleCode, type), ...config });
  };

  switch (type) {
    case "OwnerShipCategory":
      return usePropertyOwnerShipCategory();
    case "OwnerType":
      return usePropertyOwnerType();
    case "SubOwnerShipCategory":
      return useSubOwnerShipCategory();
    case "Documents":
      return useDocumentRequiredScreen();
    case "UsageCategory":
      return useUsageCategory();
    case "PropertyType":
      return usePTPropertyType();
    case "PropertyCategory":
      return usePropertyCategory();
    case "RentalDetails":
      return useRentalDetails();
    case "Floor":
      return useFloorList();
    case "MapConfig":
      return useMapConfig();
    case "ChargeSlabs":
      return useChargeSlabs();
    case "NoOfFloors":
      return useNoOfFloors();
    case "PropertyNewUsageType":
      return usePropertyNewUsageType();
    case "PropertyNewType":
      return usePropertyNewType();
    case "PropertyToUsageMapping":
      return PropertyToUsageMapping();
    case "PropertyType2":
      return PropertyType2();
    default:
      return _default();
  }
};

export default usePropertyMDMS;
