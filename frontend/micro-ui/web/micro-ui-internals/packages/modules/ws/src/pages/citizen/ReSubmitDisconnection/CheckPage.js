import {
  Card,
  CardHeader,
  CardSubHeader,
  CardText,
  CitizenInfoLabel,
  LinkButton,
  Row,
  StatusTable,
  SubmitBar,
  EditIcon,
  Header,
  Loader,
} from "@djb25/digit-ui-react-components";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, Link } from "react-router-dom";
import DisconnectTimeline from "../../../components/DisconnectTimeline";
import { convertDateToEpoch, convertEpochToDate, createPayloadOfWSReSubmitDisconnection } from "../../../utils";

const CheckPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const value = Digit.SessionStorage.get("WS_DISCONNECTION");
  let routeLink = `/digit-ui/citizen/ws/resubmit-disconnect-application`;
  if (window.location.href.includes("/resubmit")) routeLink = `/digit-ui/citizen/ws/resubmit-disconnect-application`;

  function routeTo(jumpTo) {
    location.href = jumpTo;
  }
  const [isEnableLoader, setIsEnableLoader] = useState(false);

  const {
    isLoading: updatingWaterApplicationLoading,
    isError: updateWaterApplicationError,
    data: updateWaterResponse,
    error: updateWaterError,
    mutate: waterUpdateMutation,
  } = Digit.Hooks.ws.useWSApplicationActions("WATER");

  const {
    isLoading: updatingSewerageApplicationLoading,
    isError: updateSewerageApplicationError,
    data: updateSewerageResponse,
    error: updateSewerageError,
    mutate: sewerageUpdateMutation,
  } = Digit.Hooks.ws.useWSApplicationActions("SEWERAGE");

  const closeToastOfError = () => {
    setShowToast(null);
  };

  const onSubmit = async (data) => {
    const appData = value?.applicationData || value || {};
    const isWater =
      appData?.water === true ||
      appData?.service?.toLowerCase() === "water" ||
      appData?.connectionNo?.includes("WS") ||
      appData?.applicationNo?.includes("WS") ||
      value?.connectionNo?.includes("WS") ||
      value?.serviceType?.toUpperCase() === "WATER" ||
      value?.serviceType?.toUpperCase() === "WS" ||
      appData?.additionalDetails?.serviceType?.code === "WATER" ||
      !appData?.connectionNo?.includes("SW");

    const serviceType = isWater ? "WATER" : "SEWERAGE";
    const payload = await createPayloadOfWSReSubmitDisconnection(data, value, serviceType);
    if (payload?.WaterConnection?.water) {
      if (waterUpdateMutation) {
        setIsEnableLoader(true);
        await waterUpdateMutation(payload, {
          onError: (error, variables) => {
            setIsEnableLoader(false);
            setError({ key: "error", message: error?.response?.data?.Errors?.[0].message ? error?.response?.data?.Errors?.[0].message : error });
            setTimeout(closeToastOfError, 5000);
          },
          onSuccess: async (data, variables) => {
            Digit.SessionStorage.set("WS_DISCONNECTION", {
              ...value?.applicationData,
              ...value?.WSDisconnectionForm,
              DisconnectionResponse: data?.WaterConnection?.[0],
            });
            navigate(`/digit-ui/citizen/ws/disconnect-acknowledge?applicationNumber=${data?.WaterConnection?.[0]?.applicationNo}`);
          },
        });
      }
    } else if (payload?.SewerageConnection?.sewerage) {
      if (sewerageUpdateMutation) {
        setIsEnableLoader(true);
        await sewerageUpdateMutation(payload, {
          onError: (error, variables) => {
            setIsEnableLoader(false);
            setError({ key: "error", message: error?.response?.data?.Errors?.[0].message ? error?.response?.data?.Errors?.[0].message : error });
            setTimeout(closeToastOfError, 5000);
          },
          onSuccess: async (data, variables) => {
            Digit.SessionStorage.set("WS_DISCONNECTION", {
              ...value?.applicationData,
              ...value?.WSDisconnectionForm,
              DisconnectionResponse: data?.SewerageConnections?.[0],
            });
            navigate(`/digit-ui/citizen/ws/disconnect-acknowledge?applicationNumber=${data?.SewerageConnections?.[0]?.applicationNo}`);
          },
        });
      }
    }
  };

  if (isEnableLoader) {
    return <Loader />;
  }

  return (
    <React.Fragment>
      <div className="employee-form-section-wrapper">
        <DisconnectTimeline currentStep={3} />
        <div style={{ width: "100%" }}>
          <Header styles={{ fontSize: "32px" }}>{t("WS_COMMON_SUMMARY")}</Header>
          <Card style={{ paddingRight: "16px" }}>
            <div style={{ display: "inline" }}>
              <CardHeader styles={{ fontSize: "28px" }}>{t("WS_DISCONNECTION_APPLICATION_DETAILS")}</CardHeader>
              <LinkButton
                label={<EditIcon style={{ marginTop: "-20px", float: "right", position: "relative", bottom: "32px" }} />}
                style={{ width: "100px", display: "inline" }}
                onClick={() => routeTo(`${routeLink}/application-form`)}
              />
            </div>
            <StatusTable>
              <Row
                className="border-none"
                label={t("WS_DISCONNECTION_CONSUMER_NUMBER")}
                text={value.connectionNo || value?.applicationData?.connectionNo}
              />
              <Row className="border-none" label={t("WS_DISCONNECTION_TYPE")} text={t(value.WSDisconnectionForm.type.value.i18nKey)} />
              <Row
                className="border-none"
                label={t("WS_DISCONNECTION_PROPOSED_DATE")}
                text={convertEpochToDate(convertDateToEpoch(value.WSDisconnectionForm.date))}
              />
              <Row
                className="border-none"
                label={t("WS_DISCONNECTION_REASON")}
                text={t(
                  value.WSDisconnectionForm.reason?.value?.i18nKey ||
                    value.WSDisconnectionForm.reason?.value?.code ||
                    value.WSDisconnectionForm.reason?.value ||
                    "CS_NA",
                )}
              />
            </StatusTable>
          </Card>

          <Card style={{ paddingRight: "16px" }}>
            <SubmitBar label={t("CS_COMMON_SUBMIT")} onSubmit={() => onSubmit(value?.WSDisconnectionForm)} />
          </Card>
        </div>
      </div>
    </React.Fragment>
  );
};
export default CheckPage;
