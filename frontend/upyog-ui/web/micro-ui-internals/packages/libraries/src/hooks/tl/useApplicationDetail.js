import { TLSearch } from "../../services/molecules/TL/Search";
import { useQuery } from "@tanstack/react-query";

const useApplicationDetail = (t, tenantId, applicationNumber, config = {}, userType) => {
  let EditRenewalApplastModifiedTime = Digit.SessionStorage.get("EditRenewalApplastModifiedTime");
  return useQuery({ queryKey:
    ["APPLICATION_SEARCH", "TL_SEARCH", applicationNumber, userType, EditRenewalApplastModifiedTime], queryFn:
    () => TLSearch.applicationDetails(t, tenantId, applicationNumber, userType), ...
    config }
  );
};

export default useApplicationDetail;
