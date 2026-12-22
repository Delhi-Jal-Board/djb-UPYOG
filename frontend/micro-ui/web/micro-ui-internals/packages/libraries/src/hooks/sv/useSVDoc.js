import { useQuery } from "@tanstack/react-query";

const useSVDoc = (tenantId, moduleCode, type, config = {}) => {

  const useSVDocumentsRequiredScreen = () => {
    return useQuery({ queryKey: ["SV_DOCUMENT_REQ_SCREEN"], queryFn: () => Digit.Hooks.useSelectedMDMS().getMasterData(tenantId, moduleCode, "Documents"), ...config });
  };
  const _default = () => {
    return useQuery({ queryKey: [tenantId, moduleCode, type], queryFn: () => Digit.Hooks.useSelectedMDMS().getMultipleTypes(tenantId, moduleCode, type), ...config });
  };

  switch (type) {

    case "Documents":
      return useSVDocumentsRequiredScreen();

    default:
      return _default();
  }
};

export default useSVDoc;
