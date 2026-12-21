import React from "react";
import { useQuery } from "@tanstack/react-query";
import { TLService } from "../../services/elements/TL";

const useSearch = ({ tenantId, filters, config = {} }) => useQuery({ queryKey:
  ["TL_SEARCH", tenantId, ...Object.keys(filters)?.map((e) => filters?.[e])], queryFn:
  () => TLService.TLsearch({ tenantId, filters }),

  // select: (data) => data.Licenses,
  ...config }

);


export default useSearch;
