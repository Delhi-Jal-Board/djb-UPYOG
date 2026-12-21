import { WSService } from "../../services/elements/WS";
import { useMutation } from "@tanstack/react-query";

const useWSBillingStatement = (businessService = "WS") => {
    return useMutation({ mutationFn: (details) => WSService.monthlyBillingSearch(details, {}, businessService) });
};

export default useWSBillingStatement;
