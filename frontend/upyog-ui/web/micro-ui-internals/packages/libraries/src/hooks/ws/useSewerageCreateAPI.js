import { WSService } from "../../services/elements/WS";
import { useMutation } from "@tanstack/react-query";

const useSewerageCreateAPI = (businessService = "WATER") => {
    return useMutation({ mutationFn: (data) => WSService.create(data, businessService) });
};

export default useSewerageCreateAPI;
