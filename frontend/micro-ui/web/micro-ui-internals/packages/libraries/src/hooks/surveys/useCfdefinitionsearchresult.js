import { Surveys } from "../../services/elements/Surveys";
import { useQuery } from "@tanstack/react-query";

const useCfdefinitionsearchresult = (filters, config) => {
  console.log(config, "useCfdefinitionsearchresult");
  return useQuery({ queryKey: [`useCfdefinitionsearchresult_search_surveys_${new Date()}`], queryFn: () => Surveys.cfdefinitionsearch(filters), ...config });
};

export default useCfdefinitionsearchresult;
