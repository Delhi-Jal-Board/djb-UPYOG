import { Surveys } from "../../services/elements/Surveys";
import { useMutation } from "@tanstack/react-query";

const useCreateSurveysDef = (filters, config) => {
  console.log("useCreateSurveysDef");

  return useMutation({ mutationFn: (filters) => Surveys.createSurvey(filters) });
};

export default useCreateSurveysDef;
