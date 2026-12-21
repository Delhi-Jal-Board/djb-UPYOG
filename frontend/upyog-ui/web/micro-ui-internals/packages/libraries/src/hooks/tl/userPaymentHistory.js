import { useQuery } from "@tanstack/react-query";
import { PaymentService } from "../../services/elements/Payment";

const useTLPaymentHistory = (tenantId, id, config = {}) => {
  return useQuery({ queryKey: ["PAYMENT_HISTORY", id], queryFn: () => PaymentService.getReciept(tenantId, "TL", { consumerCodes: id }), ...config });
};

export default useTLPaymentHistory;
