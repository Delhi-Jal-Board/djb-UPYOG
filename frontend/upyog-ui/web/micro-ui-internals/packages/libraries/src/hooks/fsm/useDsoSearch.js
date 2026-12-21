import React from "react";
import { useQuery } from "@tanstack/react-query";
import DsoDetails from "../../services/molecules/FSM/DsoDetails";

const useDsoSearch = (tenantId, filters, config = {}) => {
  return useQuery({ queryKey: ["DSO_SEARCH", filters], queryFn: () => DsoDetails(tenantId, filters), ...config });
};

export default useDsoSearch;
