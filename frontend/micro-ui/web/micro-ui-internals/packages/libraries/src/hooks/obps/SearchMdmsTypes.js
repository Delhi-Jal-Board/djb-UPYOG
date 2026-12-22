import { useQuery } from "@tanstack/react-query";
import { MdmsService } from "../../services/elements/MDMS";

const SearchMdmsTypes = {
  useApplicationTypes: (tenantId) =>
  useQuery({ queryKey:
    [tenantId, "BPA_MDMS_APPLICATION_STATUS"], queryFn:
    () =>
    MdmsService.getDataByCriteria(
      tenantId,
      {
        details: {
          tenantId: tenantId,
          moduleDetails: [
          {
            moduleName: "BPA",
            masterDetails: [
            {
              name: "ApplicationType"
            }]

          }]

        }
      },
      "BPA"
    ),

    select: (data) => {
      return [
      ...data?.BPA?.ApplicationType?.map((type) => ({
        code: type.code,
        i18nKey: `WF_BPA_${type.code}`
      }))];

    } }

  ),

  useServiceTypes: (tenantId) =>
  useQuery({ queryKey:
    [tenantId, "BPA_MDMS_SERVICE_STATUS"], queryFn:
    () =>
    MdmsService.getDataByCriteria(
      tenantId,
      {
        details: {
          tenantId: tenantId,
          moduleDetails: [
          {
            moduleName: "BPA",
            masterDetails: [
            {
              name: "ServiceType"
            }]

          }]

        }
      },
      "BPA"
    ),

    select: (data) => {
      return [
      ...data?.BPA?.ServiceType?.map((type) => ({
        code: type.code,
        i18nKey: `BPA_SERVICETYPE_${type.code}`,
        applicationType: type.applicationType
      }))];

    } }

  ),

  useBPAREGServiceTypes: (tenantId) =>
  useQuery({ queryKey:
    [tenantId, "BPAREG_MDMS_SERVICE_STATUS"], queryFn:
    () =>
    MdmsService.getDataByCriteria(
      tenantId,
      {
        details: {
          tenantId: tenantId,
          moduleDetails: [
          {
            moduleName: "StakeholderRegistraition",
            masterDetails: [
            {
              name: "TradeTypetoRoleMapping"
            }]

          }]

        }
      },
      "StakeholderRegistraition"
    ),

    select: (data) => {
      return [
      ...data?.StakeholderRegistraition?.TradeTypetoRoleMapping?.map((type) => ({
        code: type.tradeType?.split(".")[0],
        i18nKey: `TRADELICENSE_TRADETYPE_${type.tradeType?.split(".")[0]}`
      }))];

    } }

  ),

  useBPAServiceTypes: (tenantId) =>
  useQuery({ queryKey:
    [tenantId, "BPA_MDMS_SERVICE_STATUS"], queryFn:
    () =>
    MdmsService.getDataByCriteria(
      tenantId,
      {
        details: {
          tenantId: tenantId,
          moduleDetails: [
          {
            moduleName: "BPA",
            masterDetails: [
            {
              name: "BPAAppicationMapping"
            }]

          }]

        }
      },
      "BPA"
    ),

    select: (data) => {
      return [
      ...data?.BPA?.BPAAppicationMapping?.filter(function (currentObject) {
        const userInfos = sessionStorage.getItem("Digit.citizen.userRequestObject");
        const userInfo = userInfos ? JSON.parse(userInfos) : {};
        const userInformation = userInfo?.value?.info;
        let flag = 0;
        currentObject?.roles?.map((bpaRole) => {
          // const found = Digit.UserService.getUser()?.info?.roles.some(role => role?.code === bpaRole )
          const found = userInformation?.roles.some((role) => role?.code === bpaRole);
          if (found == true) flag = 1;
        });
        if (flag == 1) return true;else
        return false;
      }).map((type) => ({
        code: type.code,
        i18nKey: `BPA_SERVICETYPE_${type.code}`,
        applicationType: type.applicationType
      }))];

    } }

  ),

  getFormConfig: (tenantId, config) =>
  useQuery({ queryKey:
    [tenantId, "FORM_CONFIG"], queryFn:
    () =>
    MdmsService.getDataByCriteria(
      tenantId,
      {
        details: {
          tenantId: tenantId,
          moduleDetails: [
          {
            moduleName: "BPA",
            masterDetails: [
            {
              name: "BuildingPermitConfig"
            },
            {
              name: "EdcrConfig"
            },
            {
              name: "InspectionReportConfig"
            },
            {
              name: "OCBuildingPermitConfig"
            },
            {
              name: "OCEdcrConfig"
            },
            {
              name: "StakeholderConfig"
            }]

          }]

        }
      },
      "BPA"
    ),
    select: (d) => d.BPA, ...config }
  )
};

export default SearchMdmsTypes;
