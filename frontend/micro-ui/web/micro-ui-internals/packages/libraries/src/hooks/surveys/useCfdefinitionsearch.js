import { Surveys } from "../../services/elements/Surveys";
import { useQuery } from "@tanstack/react-query";

const useCfdefinitionsearch = (filters, config) => {
  return useQuery({ queryKey: [`search_surveys`, filters.Pagination, filters.ServiceDefinitionCriteria], queryFn: () => Surveys.cfdefinitionsearch(filters), ...config });
};

export default useCfdefinitionsearch;
