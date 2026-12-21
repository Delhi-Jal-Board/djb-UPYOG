import { useQuery } from "@tanstack/react-query";
import { FSMService } from "../../services/elements/FSM";

const useSurveyorSearch = (tenantId, filters, config = {}) => {
  return useQuery({ queryKey: ["FSM_SURVEYOR_SEARCH", filters], queryFn: () => FSMService.surveyorSearch(tenantId, filters), ...config });
};

export default useSurveyorSearch;
