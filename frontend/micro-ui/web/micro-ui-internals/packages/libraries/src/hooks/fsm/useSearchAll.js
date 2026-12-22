import { Search } from "../../services/molecules/FSM/Search";
import { useQuery } from "@tanstack/react-query";

const useSearchAll = (tenantId, filters, queryFn, config = {}) => {
  const defaultSelect = (data) => ({ data: { table: data.fsm ? data.fsm : [data] }, totalCount: data.totalCount ? data.totalCount : 1 });
  return useQuery({ queryKey: ["FSM_CITIZEN_SEARCH", filters], queryFn: typeof queryFn === "function" ? queryFn : () => Search.all(tenantId, filters),
    select: defaultSelect,
    ...config }
  );
};

export default useSearchAll;
