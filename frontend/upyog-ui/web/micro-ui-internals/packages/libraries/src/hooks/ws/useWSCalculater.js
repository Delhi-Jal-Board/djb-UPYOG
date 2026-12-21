import { WSService } from "../../services/elements/WS";
import { useMutation } from "@tanstack/react-query";

const useWSCalculater = ({ tenantId, filters, config = {} } = {}) => {
  return useMutation({ mutationFn: (data) => WSService.WSCalculateCharges({ details: data, tenantId, filters }), ...config });
};

export default useWSCalculater;
