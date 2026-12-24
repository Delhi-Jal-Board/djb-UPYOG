import React, { useState, useEffect } from "react";
import { Loader, Modal, FormComposer, CardLabelError } from "@djb25/digit-ui-react-components";
import { configWSApproverApplication, configWSDisConnectApplication } from "../config";
// import * as predefinedConfig from "../config";
import cloneDeep from "lodash/cloneDeep";

const Heading = (props) => {
  return <h1 className="heading-m">{props.label}</h1>;
};

const Close = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#FFFFFF">
    <path d="M0 0h24v24H0V0z" fill="none" />
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
  </svg>
);

const CloseBtn = (props) => {
  return (
    <div className="icon-bg-secondary" onClick={props.onClick}>
      <Close />
    </div>
  );
};

const convertDateToEpochNew = (dateString, dayStartOrEnd = "dayend") => {
  //example input format : "2018-10-02"
  try {
    const parts = dateString.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    const DateObj = new Date(Date.UTC(parts[1], parts[2] - 1, parts[3]));

    DateObj.setMinutes(DateObj.getMinutes() + DateObj.getTimezoneOffset());
    if (dayStartOrEnd === "dayend") {
      DateObj.setHours(DateObj.getHours() + 24);
      DateObj.setSeconds(DateObj.getSeconds() - 1);
    }
    return DateObj.getTime();
  } catch (e) {
    return dateString;
  }
};

const ActionModal = ({
  t,
  action,
  tenantId,
  state,
  id,
  closeModal,
  submitAction,
  actionData,
  applicationData,
  businessService,
  moduleCode,
  approvalChecklist,
  showApprovalChecklist,
  cardClassName,
  cardFormWrapperClassName,
  cardFormClassName,
  formClassName,
}) => {
  const { data: approverData, isLoading: PTALoading } = Digit.Hooks.useEmployeeSearch(
    tenantId,
    {
      roles: action?.assigneeRoles?.map?.((e) => ({ code: e })),
      isActive: true,
    },
    { enabled: !action?.isTerminateState },
  );

  const [config, setConfig] = useState({});
  const [defaultValues, setDefaultValues] = useState({});
  const [approvers, setApprovers] = useState([]);
  const [selectedApprover, setSelectedApprover] = useState({});
  const [file, setFile] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [error, setError] = useState(null);
  const [selectedReason, setSelectedReason] = useState(null);
  const [otherReasonText, setOtherReasonText] = useState("");

  const isMutationApp =
    applicationData?.applicationType?.includes("MUTATION") ||
    applicationData?.businessService?.includes("MUTATION") ||
    businessService?.includes("MUTATION") ||
    applicationData?.applicationNo?.includes("MUT");

  const isReasonRequiredAction = action?.action?.includes("SEND_BACK") || action?.action?.includes("REJECT");

  const isMobile = window.Digit.Utils.browser.isMobile();
  const isEmployee = window.location.href.includes("/employee");

  useEffect(() => {
    setApprovers(approverData?.Employees?.map((employee) => ({ uuid: employee?.uuid, name: employee?.user?.name })));
  }, [approverData]);

  function selectFile(e) {
    setFile(e.target.files[0]);
  }

  useEffect(() => {
    (async () => {
      setError(null);
      if (file) {
        const allowedFileTypesRegex = /(.*?)(jpg|jpeg|png|image|pdf)$/i;
        if (file.size >= 5242880) {
          setError(t("CS_MAXIMUM_UPLOAD_SIZE_EXCEEDED"));
        } else if (file?.type && !allowedFileTypesRegex.test(file?.type)) {
          setError(t(`NOT_SUPPORTED_FILE_TYPE`));
        } else {
          try {
            const response = await Digit.UploadServices.Filestorage("WS", file, Digit.ULBService.getCurrentTenantId());
            if (response?.data?.files?.length > 0) {
              setUploadedFile(response?.data?.files[0]?.fileStoreId);
            } else {
              setError(t("CS_FILE_UPLOAD_ERROR"));
            }
          } catch (err) {
            console.error("Modal -> err ", err);
            setError(t("CS_FILE_UPLOAD_ERROR"));
          }
        }
      }
    })();
  }, [file]);

  function submit(data) {
    let commentValue = data?.comments || "";

    if (isReasonRequiredAction) {
      if (!selectedReason && !commentValue?.trim()) {
        setError(t("PLEASE_PROVIDE_REASON_OR_COMMENT") || "Please provide a reason or comment");
        return;
      }
      if (selectedReason) {
        const reasonValue = selectedReason?.name || (selectedReason?.i18nKey ? t(selectedReason?.i18nKey) : selectedReason?.code);
        commentValue = commentValue ? `${reasonValue}\n${commentValue}` : reasonValue;
      }
    }

    if (applicationData?.isBillAmend) {
      const comments = commentValue || (data?.comments ? data.comments : null);

      const additionalDetails = { ...applicationData?.billAmendmentDetails?.additionalDetails, comments };
      const amendment = {
        ...applicationData?.billAmendmentDetails,
        workflow: {
          businessId: applicationData?.billAmendmentDetails?.amendmentId,
          action: action?.action,
          tenantId: tenantId,
          businessService: applicationData?.applicationType?.includes("WATER") ? "WS.AMENDMENT" : "SW.AMENDMENT",
          moduleName: applicationData?.applicationType?.includes("WATER") ? "WS" : "SW",
          assignes: !selectedApprover?.uuid ? [] : [{ uuid: selectedApprover?.uuid }],
          comment: commentValue || data?.comments || "",
          documents: uploadedFile
            ? [
                {
                  documentType: action?.action + " DOC",
                  fileName: file?.name,
                  fileStoreId: uploadedFile,
                },
              ]
            : [],
        },
        additionalDetails,
        comment: commentValue || data?.comments || "",
        wfDocuments: uploadedFile
          ? [
              {
                documentType: action?.action + " DOC",
                fileName: file?.name,
                fileStoreId: uploadedFile,
              },
            ]
          : null,
        processInstance: {
          action: action?.action,
          assignes: !selectedApprover?.uuid ? [] : [{ uuid: selectedApprover?.uuid }],
          comment: commentValue || data?.comments || "",
          documents: uploadedFile
            ? [
                {
                  documentType: action?.action + " DOC",
                  fileName: file?.name,
                  fileStoreId: uploadedFile,
                },
              ]
            : [],
        },
      };
      //amendment?.additionalDetails?.comments = comments
      submitAction({ AmendmentUpdate: amendment });
      return;
    }
    let workflow = { action: action?.action, comments: commentValue, businessService, moduleName: moduleCode };
    applicationData = {
      ...applicationData,
      action: action?.action,
      oldApplication: isMutationApp ? action?.action === "REJECT" : false,
      comment: commentValue,
      assignee: !selectedApprover?.uuid ? [] : [selectedApprover?.uuid],
      assignes: !selectedApprover?.uuid ? [] : [{ uuid: selectedApprover?.uuid }],
      wfDocuments: uploadedFile
        ? [
            {
              documentType: action?.action + " DOC",
              fileName: file?.name,
              fileStoreId: uploadedFile,
            },
          ]
        : null,
      processInstance: {
        ...applicationData?.processInstance,
        action: action?.action,
        assignes: !selectedApprover?.uuid ? [] : [{ uuid: selectedApprover?.uuid }],
        comment: commentValue,
        documents: uploadedFile
          ? [
              {
                documentType: action?.action + " DOC",
                fileName: file?.name,
                fileStoreId: uploadedFile,
              },
            ]
          : [],
      },
    };
    if (showApprovalChecklist || action?.action === "SEND_BACK_TO_CITIZEN_DIRECT" || action?.action === "SEND_BACK_TO_CITIZEN") {
      const isDirect = action?.action === "SEND_BACK_TO_CITIZEN_DIRECT";
      const isSendBack = action?.action === "SEND_BACK_TO_CITIZEN";
      const resolvedCompletelySatisfied = isDirect
        ? true
        : isSendBack
          ? false
          : approvalChecklist?.isFullySatisfied !== undefined
            ? approvalChecklist.isFullySatisfied
            : applicationData?.additionalDetails?.CompletelySatisfied;

      const satisfactionRemark = approvalChecklist?.notCompletelySatisfiedRemarks || approvalChecklist?.completelySatisfiedRemarks || "";

      const remarksPayload = {};
      Object.keys(approvalChecklist || {}).forEach((key) => {
        if (key.endsWith("Remarks")) {
          remarksPayload[key] = approvalChecklist[key];
        }
      });

      applicationData.additionalDetails = {
        ...applicationData?.additionalDetails,
        ...(showApprovalChecklist
          ? {
              waterPipelineFacility:
                approvalChecklist?.waterPipelineFacility !== undefined
                  ? approvalChecklist.waterPipelineFacility === true
                  : applicationData?.additionalDetails?.waterPipelineFacility,
              waterPipelineFacilityRemarks:
                approvalChecklist?.waterPipelineFacilityRemarks !== undefined
                  ? approvalChecklist.waterPipelineFacilityRemarks
                  : applicationData?.additionalDetails?.waterPipelineFacilityRemarks || "",
              sewerageFacility:
                approvalChecklist?.sewerageFacility !== undefined
                  ? approvalChecklist.sewerageFacility === true
                  : applicationData?.additionalDetails?.sewerageFacility,
              sewerageFacilityRemarks:
                approvalChecklist?.sewerageFacilityRemarks !== undefined
                  ? approvalChecklist.sewerageFacilityRemarks
                  : applicationData?.additionalDetails?.sewerageFacilityRemarks || "",
              infrastructureChargesApplicable:
                approvalChecklist?.infrastructureChargesApplicable !== undefined
                  ? approvalChecklist.infrastructureChargesApplicable === true
                  : applicationData?.additionalDetails?.infrastructureChargesApplicable,
              infrastructureChargesApplicableRemarks:
                approvalChecklist?.infrastructureChargesApplicableRemarks !== undefined
                  ? approvalChecklist.infrastructureChargesApplicableRemarks
                  : applicationData?.additionalDetails?.infrastructureChargesApplicableRemarks || "",
              rainWaterHarvesting:
                approvalChecklist?.rainWaterHarvesting !== undefined
                  ? approvalChecklist.rainWaterHarvesting === true
                  : applicationData?.additionalDetails?.rainWaterHarvesting !== undefined
                    ? applicationData?.additionalDetails?.rainWaterHarvesting
                    : undefined,
              rainWaterHarvestingRemarks:
                approvalChecklist?.rainWaterHarvestingRemarks !== undefined
                  ? approvalChecklist.rainWaterHarvestingRemarks
                  : applicationData?.additionalDetails?.rainWaterHarvestingRemarks || "",
              bulkConnectionVerification:
                approvalChecklist?.bulkConnectionVerification !== undefined
                  ? approvalChecklist.bulkConnectionVerification === true
                  : applicationData?.additionalDetails?.bulkConnectionVerification,
              bulkConnectionVerificationRemarks:
                approvalChecklist?.bulkConnectionVerificationRemarks !== undefined
                  ? approvalChecklist.bulkConnectionVerificationRemarks
                  : applicationData?.additionalDetails?.bulkConnectionVerificationRemarks || "",
              ...((
                approvalChecklist?.bulkConnectionVerification !== undefined
                  ? approvalChecklist.bulkConnectionVerification === true
                  : applicationData?.additionalDetails?.bulkConnectionVerification === true
              )
                ? {
                    meterSize:
                      approvalChecklist?.meterSize !== undefined
                        ? approvalChecklist.meterSize
                        : applicationData?.additionalDetails?.meterSize || "15 mm",
                    ferruleSize:
                      approvalChecklist?.ferruleSize !== undefined
                        ? approvalChecklist.ferruleSize
                        : applicationData?.additionalDetails?.ferruleSize || "8 mm",
                  }
                : {}),
            }
          : {}),
        CompletelySatisfied: resolvedCompletelySatisfied,
        ...remarksPayload,
      };

      if (resolvedCompletelySatisfied === true) {
        delete applicationData.additionalDetails.notCompletelySatisfiedRemarks;
        delete applicationData.additionalDetails.completelySatisfiedRemarks;
      } else if (satisfactionRemark) {
        applicationData.additionalDetails.notCompletelySatisfiedRemarks = satisfactionRemark;
        applicationData.additionalDetails.completelySatisfiedRemarks = satisfactionRemark;
      }

      if (!commentValue && resolvedCompletelySatisfied === false && satisfactionRemark) {
        commentValue = satisfactionRemark;
        workflow.comments = satisfactionRemark;
        applicationData.comment = satisfactionRemark;
        if (applicationData.processInstance) {
          applicationData.processInstance.comment = satisfactionRemark;
        }
      }
    }
    if (data?.date && applicationData?.applicationType?.includes("DISCONNECT")) {
      const disconnectionExecutionDate = cloneDeep(data?.date);
      applicationData.disconnectionExecutionDate = convertDateToEpochNew(disconnectionExecutionDate);
    } else if (data?.date) {
      const connectionExecutionDate = cloneDeep(data?.date);
      applicationData.connectionExecutionDate = convertDateToEpochNew(connectionExecutionDate);
    } else if (action?.action === "ACTIVATE_CONNECTION" && !applicationData?.connectionExecutionDate) {
      applicationData.connectionExecutionDate = convertDateToEpochNew(new Date().toISOString().split("T")[0]);
    }
    if (
      applicationData?.processInstance?.businessService == "DisconnectWSConnection" ||
      applicationData?.processInstance?.businessService == "DisconnectSWConnection" ||
      window.location.href.includes("disconnection")
    ) {
      applicationData?.serviceType?.toUpperCase() == "WATER" || applicationData?.applicationType?.includes("WATER")
        ? submitAction({ WaterConnection: applicationData, disconnectRequest: true })
        : submitAction({ SewerageConnection: applicationData, disconnectRequest: true });
    } else if (applicationData?.applicationType == "SEWERAGE_RECONNECTION") {
      submitAction({ SewerageConnection: applicationData, disconnectRequest: false, reconnectRequest: true });
    } else if (applicationData?.applicationType == "WATER_RECONNECTION") {
      submitAction({ WaterConnection: applicationData, disconnectRequest: false, reconnectRequest: true });
    } else {
      if (!applicationData?.additionalDetails) {
        applicationData.additionalDetails = {};
      }
      const currentDues = window.dueVerificationData !== undefined ? window.dueVerificationData : applicationData?.dueVerification;
      if (currentDues !== undefined) {
        applicationData.dueVerification = currentDues;
        applicationData.additionalDetails.dueVerification = currentDues;
        applicationData.additionalDetails.hasDueVerification = Array.isArray(currentDues) && currentDues.length > 0;
        applicationData.additionalDetails.isDueVerificationRemoved = Array.isArray(currentDues) && currentDues.length === 0;
      }
      const adhocRebateData = sessionStorage.getItem("Digit.ADHOC_ADD_REBATE_DATA");
      const parsedAdhocRebateData = adhocRebateData ? JSON.parse(adhocRebateData) : "";
      if (parsedAdhocRebateData?.value?.adhocPenalty)
        applicationData.additionalDetails.adhocPenalty = parseInt(parsedAdhocRebateData?.value?.adhocPenalty) || "";
      if (parsedAdhocRebateData?.value?.adhocPenaltyComment)
        applicationData.additionalDetails.adhocPenaltyComment = parsedAdhocRebateData?.value?.adhocPenaltyComment || "";
      if (parsedAdhocRebateData?.value?.adhocPenaltyReason)
        applicationData.additionalDetails.adhocPenaltyReason = parsedAdhocRebateData?.value?.adhocPenaltyReason || "";
      if (parsedAdhocRebateData?.value?.adhocRebate)
        applicationData.additionalDetails.adhocRebate = parseInt(parsedAdhocRebateData?.value?.adhocRebate) || "";
      if (parsedAdhocRebateData?.value?.adhocRebateComment)
        applicationData.additionalDetails.adhocRebateComment = parsedAdhocRebateData?.value?.adhocRebateComment || "";
      if (parsedAdhocRebateData?.value?.adhocRebateReason)
        applicationData.additionalDetails.adhocRebateReason = parsedAdhocRebateData?.value?.adhocRebateReason || "";

      applicationData?.serviceType?.toUpperCase() == "WATER" || applicationData?.applicationType?.includes("WATER")
        ? submitAction({ WaterConnection: applicationData, disconnectRequest: false, reconnectRequest: false })
        : submitAction({ SewerageConnection: applicationData, disconnectRequest: false, reconnectRequest: false });
    }
  }

  useEffect(() => {
    if (
      applicationData?.processInstance?.businessService == "DisconnectWSConnection" ||
      applicationData?.processInstance?.businessService == "DisconnectSWConnection"
    ) {
      if (action) {
        setConfig(
          configWSDisConnectApplication({
            t,
            action,
            approvers,
            selectedApprover,
            setSelectedApprover,
            selectFile,
            uploadedFile,
            setUploadedFile,
            businessService,
            error,
          }),
        );
      }
    } else {
      if (action) {
        setConfig(
          configWSApproverApplication({
            t,
            action,
            approvers,
            selectedApprover,
            setSelectedApprover,
            selectFile,
            uploadedFile,
            setUploadedFile,
            businessService,
            error,
            isReasonRequiredAction,
            selectedReason,
            setSelectedReason,
            otherReasonText,
            setOtherReasonText,
            applicationData,
          }),
        );
      }
    }
  }, [
    action,
    approvers,
    uploadedFile,
    error,
    isReasonRequiredAction,
    selectedReason,
    otherReasonText,
    showApprovalChecklist,
    approvalChecklist,
    applicationData,
  ]);

  return action && config.form ? (
    <Modal
      headerBarMain={<Heading label={t(config.label.heading)} />}
      headerBarEnd={<CloseBtn onClick={closeModal} />}
      actionCancelLabel={t(config.label.cancel)}
      actionCancelOnSubmit={closeModal}
      actionSaveLabel={t(config.label.submit)}
      actionSaveOnSubmit={() => {}}
      formId="modal-action"
      style={isMobile && isEmployee ? { width: "100%", height: "auto" } : {}}
    >
      {PTALoading ? (
        <Loader />
      ) : (
        <React.Fragment>
          {error && <CardLabelError style={{ marginBottom: "12px", marginLeft: "12px", marginRight: "12px" }}>{error}</CardLabelError>}
          <FormComposer
            config={config.form}
            noBoxShadow
            inline
            childrenAtTheBottom
            onSubmit={submit}
            defaultValues={defaultValues}
            formId="modal-action"
            cardFormClassName={cardFormClassName}
            cardFormWrapperClassName={cardFormWrapperClassName}
            cardClassName={cardClassName}
            formClassName={formClassName}
          />
        </React.Fragment>
      )}
    </Modal>
  ) : (
    <Loader />
  );
};

export default ActionModal;
