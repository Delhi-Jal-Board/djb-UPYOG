import { useQuery, useQueryClient } from "@tanstack/react-query";

const usePropertySearchWithDue = ({ tenantId, filters, auth = true, configs }) => {
  const client = useQueryClient();

  const getOwnerNames = (propertyData) => {
    const getActiveOwners = propertyData?.owners?.filter((owner) => owner?.active);
    const getOwnersList = getActiveOwners?.map((activeOwner) => activeOwner?.name)?.join(",");
    return getOwnersList;
  };

  const defaultSelect = (data) => {
    let consumerCodes = [];
    let formattedData = {};
    data.Properties.map((property) => {
      if (property.status) consumerCodes.push(property.propertyId);
      property.units = property?.units?.filter((unit) => unit.active);
      property.owners = property?.owners?.filter((owner) => {
        if (property?.status === "INWORKFLOW" && property?.creationReason === "MUTATION") return owner.status === "INACTIVE";
        return owner.status === "ACTIVE";
      });
      formattedData[property.propertyId] = {
        propertyId: property?.propertyId,
        name: property?.owners?.[0].name,
        status: property?.status,
        due: false,
        locality: `${property?.tenantId?.replace(".", "_")?.toUpperCase()}_REVENUE_${property?.address?.locality?.code}`,
        owners: property?.owners,
        documents: property?.documents,
        ownerNames: getOwnerNames(property)
      };
    });
    data["ConsumerCodes"] = consumerCodes;
    data["FormattedData"] = formattedData;
    return data;
  };

  const { isLoading, error, data } = useQuery({ queryKey:
    ["propertySearchList", tenantId, filters, auth], queryFn:
    () => configs.enabled && Digit.PTService.search({ tenantId, filters, auth: auth }),
    ...configs,
    select: defaultSelect }

  );
  let consumerCodes = data?.ConsumerCodes?.join(",") || "";
  const { isLoading: billLoading, data: billData, isSuccess } = useQuery({ queryKey:
    ["propertySearchBillList", tenantId, filters, data, auth, consumerCodes], queryFn:
    () => configs.enabled && data && Digit.PTService.fetchPaymentDetails({ tenantId, consumerCodes, auth: auth }),
    ...configs,
    select: (billResp) => {
      data["Bill"] =
      billResp?.Bill?.reduce((curr, acc) => {
        curr[acc?.consumerCode] = acc?.totalAmount;
        data["FormattedData"][acc?.consumerCode]["due"] = acc?.totalAmount;
        return curr;
      }, {}) || {};
      return billResp;
    } }

  );
  return {
    isLoading: isLoading || billLoading,
    error,
    data,
    billData,
    isSuccess,
    revalidate: () => {
      client.invalidateQueries({ queryKey: ["propertySearchBillList", tenantId, filters, auth] });
      client.invalidateQueries({ queryKey: ["propertySearchList", tenantId, filters, auth] });
    }
  };
};

export default usePropertySearchWithDue;
