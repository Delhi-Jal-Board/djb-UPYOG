import React, { useRef } from "react";
import { ActionBar, Card, CardHeader, CardLabel, CardLabelDesc, DownloadIcon, Header, Loader, SubmitBar } from "@djb25/digit-ui-react-components";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";

const RequiredDocuments = ({ path }) => {
  //connectionNumber=WS/107/2021-22/227166&tenantId=pb.amritsar&service=WATER&connectionType=Metered
  const { search } = useLocation();
  let { state } = useLocation();
  state = state ? (typeof state === "string" ? JSON.parse(state) : state) : {};
  const navigate = useNavigate();
  const { t } = useTranslation();
  const stateId = Digit.ULBService.getStateId();
  const fullPageRef = useRef();

  const { isLoading: BillAmendmentMDMSLoading, data: BillAmendmentMDMS } = Digit.Hooks.ws.WSSearchMdmsTypes.useWSMDMSBillAmendment({
    tenantId: stateId,
  });
  const redirectToBillAmdmentPage = () => {
    navigate(`${path}/bill-amendment${search}`, { state: JSON.stringify({ data: state?.data }) });
  };
  const handlePrint = () => Digit.Download.PDF(fullPageRef, t("ES_COMMON_WS_DOCUMENTS_REQUIRED"));

  return (
    <React.Fragment>
      <div ref={fullPageRef}>
        <div className="options">
          <Header>{t("ES_COMMON_WS_DOCUMENTS_REQUIRED")}</Header>
          <div className="mrsm" style={{ marginRight: "35px" }} onClick={handlePrint}>
            <DownloadIcon className="mrsm" />
            {t(`ES_WS_REQUIRED_DOCS_DOWNLOAD`)}
          </div>
        </div>
        <Card style={{ position: "relative" }} className={"employeeCard-override"}>
          {BillAmendmentMDMSLoading ? (
            <Loader />
          ) : (
            BillAmendmentMDMS?.map((e) => {
              return (
                <React.Fragment>
                  <CardHeader>{t(e.code).replaceAll("_", " ")}</CardHeader>
                  <CardLabel>{t(`WS_DOCS_REQ_INFO`)}</CardLabel>
                  {e.allowedDocuments.allowedDocs.map((e, i) => (
                    <CardLabelDesc>
                      {i + 1}. {t(`${e.documentType}`)}
                    </CardLabelDesc>
                  ))}
                </React.Fragment>
              );
            })
          )}
        </Card>
      </div>
      <ActionBar>
        <SubmitBar label={t("WS_COMMON_BUTTON_APPLY")} onSubmit={() => redirectToBillAmdmentPage()} />
      </ActionBar>
    </React.Fragment>
  );
};

export default RequiredDocuments;
