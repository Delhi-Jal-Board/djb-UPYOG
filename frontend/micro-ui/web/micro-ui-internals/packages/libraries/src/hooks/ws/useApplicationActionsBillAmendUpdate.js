import { useMutation } from "@tanstack/react-query";
import ApplicationUpdateActionsBillAmendUpdate from "../../services/molecules/WS/ApplicationUpdateActionsBillAmendUpdate";

const useApplicationActionsBillAmendUpdate = () => {
    return useMutation({ mutationFn: (applicationData) => ApplicationUpdateActionsBillAmendUpdate(applicationData) });
};

export default useApplicationActionsBillAmendUpdate;
