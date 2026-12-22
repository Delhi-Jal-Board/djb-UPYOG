import { useQuery } from "@tanstack/react-query";
import { PaymentService } from "../../services/elements/Payment";

const usePaymentHistory = (tenantId, id, config = {}) => {
  return useQuery({ queryKey: ["PAYMENT_HISTORY", id], queryFn: () => PaymentService.getReciept(tenantId, "FSM.TRIP_CHARGES", { consumerCodes: id }), ...config });
};

export default usePaymentHistory;
