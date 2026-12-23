import { Surveys } from "../../services/elements/Surveys";
import { useMutation } from "@tanstack/react-query";

const useUpdateSurvey = (filters, config) => {
  console.log("updateSurvey")
  return useMutation({ mutationFn: (filters) => Surveys.updateSurvey(filters) });
};

export default useUpdateSurvey;
