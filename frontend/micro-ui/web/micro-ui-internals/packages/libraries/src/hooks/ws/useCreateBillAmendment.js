import { useMutation } from "@tanstack/react-query"
import Create from "../../services/molecules/WS/Create"

const useCreateBillAmendment = () => {
    return useMutation({ mutationFn: (data) => Create.BillAmendment(data) })
}

export default useCreateBillAmendment
