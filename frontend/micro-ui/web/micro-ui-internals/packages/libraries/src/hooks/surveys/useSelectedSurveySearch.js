import { Surveys } from "../../services/elements/Surveys";
import { useQuery } from "@tanstack/react-query";

const useSelectedSurveySearch = (filters, config) => {
  console.log(config, "useSelectedSurveySearch");
  return useQuery({ queryKey: [`search_selected_survey_${new Date()}`], queryFn: () => Surveys.selectedSurveySearch(filters), ...config });
};

export default useSelectedSurveySearch;
