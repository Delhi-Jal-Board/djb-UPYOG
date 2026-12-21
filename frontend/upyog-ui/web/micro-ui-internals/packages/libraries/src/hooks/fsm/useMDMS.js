import { MdmsService } from "../../services/elements/MDMS";
import { useQuery } from "@tanstack/react-query";

const useMDMS = (tenantId, moduleCode, type, config = {}, payload = []) => {
  const queryConfig = { staleTime: Infinity, ...config };

  const useSanitationType = () => {
    return useQuery({ queryKey: ["FSM_SANITATION_TYPE"], queryFn: () => MdmsService.getSanitationType(tenantId, moduleCode), ...queryConfig });
  };

  const usePitType = () => {
    return useQuery({ queryKey: ["FSM_PIT_TYPE"], queryFn: () => MdmsService.getPitType(tenantId, moduleCode, queryConfig) });
  };

  const useApplicationChannel = () => {
    return useQuery({ queryKey: ["FSM_APPLICATION_NEW_APPLICATION_CHANNEL"], queryFn: () => MdmsService.getApplicationChannel(tenantId, moduleCode, type), ...queryConfig });
  };

  const useEmployeeApplicationChannel = () => {
    async function onlyEmployeeChannels() {
      const allApplicationChannels = await MdmsService.getApplicationChannel(tenantId, moduleCode, type);
      return allApplicationChannels.filter((type) => !type.citizenOnly);
    }
    return useQuery({ queryKey: ["FSM_APPLICATION_EDIT_APPLICATION_CHANNEL"], queryFn: () => onlyEmployeeChannels(), ...queryConfig });
  };

  const useUrcConfig = () => {
    return useQuery({ queryKey: ["FSM_APPLICATION_NEW_URC_CONFIG"], queryFn: () => MdmsService.getUrcConfig(tenantId, moduleCode, type), ...queryConfig });
  };

  const usePropertyType = () => {
    return useQuery({ queryKey: ["FSM_PROPERTY_TYPE"], queryFn: () => MdmsService.getPropertyType(tenantId, moduleCode, type), ...queryConfig });
  };

  const usePropertySubType = () => {
    return useQuery({ queryKey: ["FSM_PROPERTY_SUBTYPE"], queryFn: () => MdmsService.getPropertyType(tenantId, moduleCode, type), ...queryConfig });
  };

  const useChecklist = () => {
    return useQuery({ queryKey: ["FSM_CHECKLIST"], queryFn: () => MdmsService.getChecklist(tenantId, moduleCode), ...queryConfig });
  };

  const useVehicleType = () => {
    return useQuery({ queryKey: ["FSM_VEHICLE_TYPE"], queryFn: () => MdmsService.getVehicleType(tenantId, moduleCode, type), ...queryConfig });
  };

  const useSlumLocality = () => {
    return useQuery({ queryKey:
      ["SLUM_LOCALITY_MAPPING", tenantId, moduleCode], queryFn:
      () => MdmsService.getSlumLocalityMapping(tenantId, moduleCode, type), ...
      queryConfig }
    );
  };

  const useReason = () => {
    return useQuery({ queryKey: ["CANCELLATION_REASON"], queryFn: () => MdmsService.getReason(tenantId, moduleCode, type, payload), ...queryConfig });
  };

  const useRoleStatusMapping = () => {
    return useQuery({ queryKey: ["ROLE_STATUS_MAPPING"], queryFn: () => MdmsService.getRoleStatus(tenantId, moduleCode, type) });
  };
  const useCommonFieldsConfig = () => {
    return useQuery({ queryKey: ["COMMON_FIELDS"], queryFn: () => MdmsService.getCommonFieldsConfig(tenantId, moduleCode, type, payload) });
  };

  const usePreFieldsConfig = () => {
    return useQuery({ queryKey: ["PRE_FIELDS"], queryFn: () => MdmsService.getPreFieldsConfig(tenantId, moduleCode, type, payload) });
  };

  const usePostFieldsConfig = () => {
    return useQuery({ queryKey: ["POST_FIELDS"], queryFn: () => MdmsService.getPostFieldsConfig(tenantId, moduleCode, type, payload) });
  };

  const useGenderDetails = () => {
    return useQuery({ queryKey: ["FSM_GENDER_DETAILS"], queryFn: () => MdmsService.getFSMGenderType(tenantId, moduleCode, type), ...config });
  };

  const useFSTPORejectionReason = () => {
    return useQuery({ queryKey: ["FSM_FSTPO_REJECTION"], queryFn: () => MdmsService.getFSTPORejectionReason(tenantId, moduleCode, type), ...queryConfig });
  };

  const usePaymentType = () => {
    return useQuery({ queryKey: ["FSM_PAYMENT_TYPE"], queryFn: () => MdmsService.getFSMPaymentType(tenantId, moduleCode, type), ...queryConfig });
  };

  const useTripNumber = () => {
    return useQuery({ queryKey: ["FSM_TRIP_NUMBER"], queryFn: () => MdmsService.getFSMTripNumber(tenantId, moduleCode, type), ...queryConfig });
  };

  const useReceivedPaymentType = () => {
    return useQuery({ queryKey: ["FSM_RECEIVED_PAYMENT_TYPE"], queryFn: () => MdmsService.getFSMReceivedPaymentType(tenantId, moduleCode, type), ...queryConfig });
  };

  const useWSTaxHeadMaster = () => {
    return useQuery({ queryKey: ["FSM_RECEIVED_PAYMENT_TYPE"], queryFn: () => MdmsService.getWSTaxHeadMaster(tenantId, moduleCode, type), ...queryConfig });
  };

  switch (type) {
    case "SanitationType":
      return useSanitationType();

    case "ApplicationChannel":
      return useApplicationChannel();

    case "EmployeeApplicationChannel":
      return useEmployeeApplicationChannel();

    case "PropertyType":
      return usePropertyType();

    case "PropertySubtype":
      return usePropertySubType();

    case "PitType":
      return usePitType();

    case "VehicleType":
      return useVehicleType();

    case "VehicleMakeModel":
      return useVehicleType();

    case "Checklist":
      return useChecklist();

    case "Slum":
      return useSlumLocality();

    case "Reason":
      return useReason();

    case "RoleStatusMapping":
      return useRoleStatusMapping();

    case "CommonFieldsConfig":
      return useCommonFieldsConfig();
    case "PreFieldsConfig":
      return usePreFieldsConfig();
    case "PostFieldsConfig":
      return usePostFieldsConfig();
    case "FSMGenderType":
      return useGenderDetails();
    case "FSTPORejectionReason":
      return useFSTPORejectionReason();
    case "PaymentType":
      return usePaymentType();
    case "TripNumber":
      return useTripNumber();
    case "ReceivedPaymentType":
      return useReceivedPaymentType();
    case "WSTaxHeadMaster":
      return useWSTaxHeadMaster();
    case "UrcConfig":
      return useUrcConfig();
    default:
      return null;
  }
};

export default useMDMS;
