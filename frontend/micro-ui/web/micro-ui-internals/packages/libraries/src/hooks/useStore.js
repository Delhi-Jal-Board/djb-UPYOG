import { useQuery } from "@tanstack/react-query";
import { StoreService } from "../services/molecules/Store/service";

export const getInitData = (stateCode, moduleCode) => {
  return useQuery({
    queryKey: ["initData", stateCode, moduleCode],
    queryFn: () => StoreService.getInitData(stateCode, moduleCode),
  });
};