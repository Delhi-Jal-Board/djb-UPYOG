import { useQuery } from "@tanstack/react-query";
import { MdmsService } from "../../services/elements/MDMS";

const useConfig = (tenantId) => {
  return useQuery({ queryKey: ["FSM_CUSTOMIZATION_CONFIG"], queryFn: async () =>
    (await MdmsService.getCustomizationConfig(tenantId, "FSM"))["FSM"].Config.filter((item) => item.active === true).reduce(
      (finalObject, itemConfig) =>
      Object.assign(finalObject, {
        [itemConfig.code]: {
          override: itemConfig.override,
          default: itemConfig.default,
          state: itemConfig.WFState
        }
      }),
      {}
    ) }
  );
};

export default useConfig;
