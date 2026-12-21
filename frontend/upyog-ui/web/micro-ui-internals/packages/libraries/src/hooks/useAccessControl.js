import { useQuery } from "@tanstack/react-query";
import AccessControlService from "../services/elements/Access";
const useAccessControl = (tenantId) => {
  const getUserRoles = Digit.SessionStorage.get("User")?.info?.roles;

  const roles = getUserRoles?.map((role) => {
    return role.code;
  });

  const response = useQuery({
    queryKey: ["ACCESS_CONTROL", tenantId],
    queryFn: () => AccessControlService.getAccessControl(roles),
    enabled: Boolean(roles?.length),
  });
  return response;
};
export default useAccessControl;
