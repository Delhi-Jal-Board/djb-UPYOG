import { DigiLockerService } from "../../services/elements/DigiLocker";
import { PTService } from "../../services/elements/PT";
import { useMutation } from "@tanstack/react-query";

const createTokenAPI = (type) => {

  return useMutation({ mutationFn: (data) => {
    DigiLockerService.token(data)} });
 }

export default createTokenAPI;
