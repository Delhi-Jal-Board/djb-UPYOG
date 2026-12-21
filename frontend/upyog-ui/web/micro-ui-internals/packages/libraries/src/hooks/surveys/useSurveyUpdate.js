import { Surveys } from "../../services/elements/Surveys";
import { useMutation } from "@tanstack/react-query";

const useUpdateSurvey = (filters, config) => {
  console.log("updateSurvey")
  return useMutation((filters) => Surveys.updateSurvey(filters));
};

export default useUpdateSurvey;
