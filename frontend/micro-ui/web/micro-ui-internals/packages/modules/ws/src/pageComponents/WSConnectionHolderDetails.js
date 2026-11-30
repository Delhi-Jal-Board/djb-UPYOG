import {
  CardLabel,
  CardLabelError,
  CheckBox,
  CollapsibleCardPage,
  Dropdown,
  LabelFieldPair,
  MobileNumber,
  TextInput,
  WrapUnMaskComponent,
  FormStep,
  FieldLabelWithTooltip,
} from "@djb25/digit-ui-react-components";
import Timeline from "../components/Timeline";
import _ from "lodash";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import * as func from "../utils";
import { getPattern, stringReplaceAll } from "../utils";

const createConnectionHolderDetails = () => ({
  sameAsOwnerDetails: false,
  name: "",
  middleName: "",
  lastName: "",
  gender: "",
  mobileNumber: "",
  guardian: "",
  relationship: "",
  address: "",
  ownerType: "",
  documentId: "",
  documentType: "",
  file: "",
  emailId: "",
  watsAppMobileNumber: "",
  isWatsappSameAsMobile: false,
});

const isAuthRep = (type, t) => {
  if (!type) return false;
  const candidates = [typeof type === "string" ? type : "", type?.code, type?.name, type?.i18nKey, type?.i18nKey && t ? t(type.i18nKey) : ""].filter(
    Boolean
  );
  return candidates.some((cand) => {
    const s = String(cand).toLowerCase();
    return s.includes("authorized") || s.includes("representative");
  });
};

const WSConnectionHolderDetails = ({ config, onSelect, userType, formData, setError, formState, clearErrors }) => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const filters = func.getQueryStringParams(location.search);
  const [connectionHolderDetails, setConnectionHolderDetails] = useState(() => {
    const sessionDetails = Digit.SessionStorage.get("PT_CREATE_EMP_WS_NEW_FORM")?.ConnectionHolderDetails;
    if (formData?.ConnectionHolderDetails && formData.ConnectionHolderDetails.length > 0 && formData.ConnectionHolderDetails[0]?.name) {
      return [{ ...formData.ConnectionHolderDetails[0] }];
    } else if (sessionDetails && sessionDetails.length > 0 && sessionDetails[0]?.name) {
      return [{ ...sessionDetails[0] }];
    } else {
      let initData = createConnectionHolderDetails();
      const userInfo = Digit.UserService.getUser()?.info;
      if (userInfo && userInfo.type === "CITIZEN" && window.location.href.includes("citizen")) {
        initData = {
          ...initData,
          name: userInfo?.name || "",
          mobileNumber: userInfo?.mobileNumber || "",
          emailId: userInfo?.emailId || "",
          gender: userInfo?.gender ? { code: userInfo?.gender, i18nKey: `COMMON_GENDER_${userInfo?.gender}`, value: userInfo?.gender } : "",
          guardian: userInfo?.fatherOrHusbandName || "",
          relationship: userInfo?.relationship
            ? { code: userInfo?.relationship, name: userInfo?.relationship, i18nKey: `COMMON_MASTERS_OWNERTYPE_${userInfo?.relationship}` }
            : "",
        };
      }
      return [initData];
    }
  });
  const [focusIndex, setFocusIndex] = useState({ index: -1, type: "" });
  const stateId = Digit.ULBService.getStateId();
  const [isErrors, setIsErrors] = useState(true);

  const { isLoading, data: genderTypeData } = Digit.Hooks.obps.useMDMS(stateId, "common-masters", ["GenderType"]);

  let menu = [];
  genderTypeData &&
    genderTypeData["common-masters"].GenderType.filter((data) => data.active).map((genderDetails) => {
      menu.push({ i18nKey: `COMMON_GENDER_${genderDetails.code}`, code: `${genderDetails.code}`, value: `${genderDetails.code}` });
    });

  const GuardianOptions = [
    { name: "HUSBAND", code: "HUSBAND", i18nKey: "COMMON_MASTERS_OWNERTYPE_HUSBAND" },
    { name: "Father", code: "FATHER", i18nKey: "COMMON_MASTERS_OWNERTYPE_FATHER" },
  ];

  const { data: Menu, isLoading: isSpecialcategoryLoading } = Digit.Hooks.ws.useWSConfigMDMS.OwnerType(stateId);
  Menu ? Menu.sort((a, b) => t(a.i18nKey).localeCompare(t(b.i18nKey))) : "";

  useEffect(() => {
    if (userType !== "citizen") {
      const data = connectionHolderDetails.map((e) => {
        return e;
      });
      if (!_.isEqual(formData?.[config?.key], data)) {
        onSelect(config?.key, data);
      }
    }
  }, [connectionHolderDetails, config?.key]);

  useEffect(() => {
    if (formData?.ConnectionHolderDetails && formData.ConnectionHolderDetails.length > 0) {
      const incoming = formData.ConnectionHolderDetails[0];
      const current = connectionHolderDetails?.[0];
      if (incoming && (incoming.name || incoming.middleName || incoming.lastName) && !_.isEqual(current, incoming)) {
        setConnectionHolderDetails([{ ...incoming }]);
      }
    }
  }, [formData?.ConnectionHolderDetails]);

  function ispagereloadingenabled(eyeclick) {
    if (
      (window.location.href.includes("edit") || window.location.href.includes("modify")) &&
      formData?.ConnectionHolderDetails &&
      Object.values(formData?.ConnectionHolderDetails?.[0])?.length > 1
    ) {
      if (
        eyeclick === "gender" &&
        connectionHolderDetails?.[0]?.gender?.code &&
        formData?.ConnectionHolderDetails?.[0]?.gender?.code !== connectionHolderDetails?.[0]?.gender?.code
      )
        return true;
      else if (
        eyeclick === "connectionHoldersMobileNumber" &&
        connectionHolderDetails?.[0]?.mobileNumber &&
        formData?.ConnectionHolderDetails?.[0]?.mobileNumber !== connectionHolderDetails?.[0]?.mobileNumber
      )
        return true;
      else if (
        eyeclick === "fatherOrHusbandName" &&
        connectionHolderDetails?.[0]?.guardian &&
        formData?.ConnectionHolderDetails?.[0]?.guardian !== connectionHolderDetails?.[0]?.guardian
      )
        return true;
      else if (
        eyeclick === "relationship" &&
        connectionHolderDetails?.[0]?.relationship?.code &&
        formData?.ConnectionHolderDetails?.[0]?.relationship?.code !== connectionHolderDetails?.[0]?.relationship?.code
      )
        return true;
      else if (
        eyeclick === "correspondenceAddress" &&
        connectionHolderDetails?.[0]?.address &&
        formData?.ConnectionHolderDetails?.[0]?.address !== connectionHolderDetails?.[0]?.address
      )
        return true;
      else if (
        eyeclick === "ownerType" &&
        connectionHolderDetails?.[0]?.ownerType?.code &&
        formData?.ConnectionHolderDetails?.[0]?.ownerType?.code !== connectionHolderDetails?.[0]?.ownerType?.code
      )
        return true;
      else return false;
    } else return false;
  }

  useEffect(() => {
    let eyeclick = sessionStorage.getItem("eyeIconClicked");
    if (ispagereloadingenabled(eyeclick)) {
      sessionStorage.removeItem("eyeIconClicked");
      window.location.reload();
    }
  }, [formData?.ConnectionHolderDetails?.[0], connectionHolderDetails, formData]);

  useEffect(() => {
    if (!formData?.ConnectionHolderDetails) {
      let initData = createConnectionHolderDetails();
      const userInfo = Digit.UserService.getUser()?.info;
      if (userInfo && userInfo.type === "CITIZEN" && window.location.href.includes("citizen")) {
        initData = {
          ...initData,
          name: userInfo?.name || "",
          mobileNumber: userInfo?.mobileNumber || "",
          emailId: userInfo?.emailId || "",
          gender: userInfo?.gender ? { code: userInfo?.gender, i18nKey: `COMMON_GENDER_${userInfo?.gender}`, value: userInfo?.gender } : "",
          guardian: userInfo?.fatherOrHusbandName || "",
          relationship: userInfo?.relationship
            ? { code: userInfo?.relationship, name: userInfo?.relationship, i18nKey: `COMMON_MASTERS_OWNERTYPE_${userInfo?.relationship}` }
            : "",
        };
      }
      setConnectionHolderDetails([initData]);
    }
  }, [formData?.ConnectionHolderDetails]);

  const commonProps = {
    focusIndex,
    connectionHolderDetails,
    setFocusIndex,
    formData,
    formState,
    t,
    setError,
    clearErrors,
    config,
    setConnectionHolderDetails,
    setIsErrors,
    isErrors,
    connectionHolderDetails,
    filters,
    menu,

    GuardianOptions,
    Menu,
  };

  const goNext = () => {
    if (userType === "citizen") {
      onSelect(config?.key, connectionHolderDetails);
    }
  };

  if (userType === "citizen") {
    return (
      <div>
        <Timeline currentStep={2} />
        <FormStep t={t} config={config} onSelect={goNext} onSkip={() => onSelect()}>
          {connectionHolderDetails.map((connectionHolderDetail, index) => (
            <ConnectionDetails
              key={connectionHolderDetail.key || index}
              index={index}
              connectionHolderDetail={connectionHolderDetail}
              {...commonProps}
            />
          ))}
        </FormStep>
      </div>
    );
  }

  return (
    <React.Fragment>
      {connectionHolderDetails.map((connectionHolderDetail, index) => (
        <ConnectionDetails key={connectionHolderDetail.key || index} index={index} connectionHolderDetail={connectionHolderDetail} {...commonProps} />
      ))}
    </React.Fragment>
  );
};

const ConnectionDetails = (_props) => {
  const {
    connectionHolderDetail,
    focusIndex,
    setFocusIndex,
    t,
    formData,
    config,
    setError,
    clearErrors,
    formState,
    connectionHolderDetails,
    setIsErrors,
    isErrors,
    setConnectionHolderDetails,
    menu,
    GuardianOptions,
    Menu,
  } = _props;

  const {
    control,
    formState: localFormState,
    watch,
    setError: setLocalError,
    clearErrors: clearLocalErrors,
    setValue,
    trigger,
    getValues,
  } = useForm();
  // const formValue = watch();
  const [name, setName] = useState(connectionHolderDetail?.name);
  const [middleName, setMiddleName] = useState(connectionHolderDetail?.middleName);
  const [lastName, setLastName] = useState(connectionHolderDetail?.lastName);
  const [gender, setGender] = useState(connectionHolderDetail?.gender);
  const [mobileNumber, setMobileNumber] = useState(connectionHolderDetail?.mobileNumber);
  const [guardian, setGuardian] = useState(connectionHolderDetail?.guardian);
  const [relationship, setRelationship] = useState(connectionHolderDetail?.relationship);
  const [address, setAddress] = useState(connectionHolderDetail?.address);
  const [ownerType, setOwnerType] = useState(connectionHolderDetail?.ownerType);
  const [sameAsOwnerDetails, setSameAsOwnerDetails] = useState(connectionHolderDetail?.sameAsOwnerDetails);
  const [uuid, setuuid] = useState(connectionHolderDetail?.uuid);
  const [emailId, setEmailId] = useState(connectionHolderDetail?.emailId);
  const [watsAppMobileNumber, setWatsAppMobileNumber] = useState(connectionHolderDetail?.watsAppMobileNumber);
  const [isWatsappSameAsMobile, setIsWatsappSameAsMobile] = useState(connectionHolderDetail?.isWatsappSameAsMobile || false);
  const formValue = React.useMemo(
    () => ({
      name,
      middleName,
      lastName,
      gender,
      mobileNumber,
      guardian,
      relationship,
      ownerType,
      sameAsOwnerDetails,
      address,
      uuid,
      emailId,
      watsAppMobileNumber,
      isWatsappSameAsMobile,
    }),
    [
      name,
      middleName,
      lastName,
      gender,
      mobileNumber,
      guardian,
      relationship,
      ownerType,
      sameAsOwnerDetails,
      address,
      uuid,
      emailId,
      watsAppMobileNumber,
      isWatsappSameAsMobile,
    ]
  );

  useEffect(() => {
    if (connectionHolderDetail) {
      if (connectionHolderDetail.name !== undefined && connectionHolderDetail.name !== name) setName(connectionHolderDetail.name);
      if (connectionHolderDetail.middleName !== undefined && connectionHolderDetail.middleName !== middleName) setMiddleName(connectionHolderDetail.middleName);
      if (connectionHolderDetail.lastName !== undefined && connectionHolderDetail.lastName !== lastName) setLastName(connectionHolderDetail.lastName);
      if (connectionHolderDetail.gender !== undefined && connectionHolderDetail.gender !== gender) setGender(connectionHolderDetail.gender);
      if (connectionHolderDetail.mobileNumber !== undefined && connectionHolderDetail.mobileNumber !== mobileNumber) setMobileNumber(connectionHolderDetail.mobileNumber);
      if (connectionHolderDetail.guardian !== undefined && connectionHolderDetail.guardian !== guardian) setGuardian(connectionHolderDetail.guardian);
      if (connectionHolderDetail.relationship !== undefined && connectionHolderDetail.relationship !== relationship) setRelationship(connectionHolderDetail.relationship);
      if (connectionHolderDetail.address !== undefined && connectionHolderDetail.address !== address) setAddress(connectionHolderDetail.address);
      if (connectionHolderDetail.ownerType !== undefined && connectionHolderDetail.ownerType !== ownerType) setOwnerType(connectionHolderDetail.ownerType);
      if (connectionHolderDetail.sameAsOwnerDetails !== undefined && connectionHolderDetail.sameAsOwnerDetails !== sameAsOwnerDetails) setSameAsOwnerDetails(connectionHolderDetail.sameAsOwnerDetails);
      if (connectionHolderDetail.emailId !== undefined && connectionHolderDetail.emailId !== emailId) setEmailId(connectionHolderDetail.emailId);
      if (connectionHolderDetail.watsAppMobileNumber !== undefined && connectionHolderDetail.watsAppMobileNumber !== watsAppMobileNumber) setWatsAppMobileNumber(connectionHolderDetail.watsAppMobileNumber);
      if (connectionHolderDetail.isWatsappSameAsMobile !== undefined && connectionHolderDetail.isWatsappSameAsMobile !== isWatsappSameAsMobile) setIsWatsappSameAsMobile(connectionHolderDetail.isWatsappSameAsMobile);
    }
  }, [connectionHolderDetail]);
  const { errors } = localFormState;
  const isMobile = window.Digit.Utils.browser.isMobile();
  const isEmployee = window.location.href.includes("/employee");

  const { isLoading, data: privacyData } = Digit.Hooks.useCustomMDMS(Digit.ULBService.getStateId(), "DataSecurity", [{ name: "SecurityPolicy" }], {
    select: (data) => data?.DataSecurity?.SecurityPolicy?.find((elem) => elem?.model == "User") || {},
  });

  useEffect(() => {
    trigger();
  }, []);

  useEffect(() => {
    if (Object.entries(formValue).length > 0) {
      const keys = Object.keys(formValue);
      const part = {};
      keys.forEach((key) => (part[key] = connectionHolderDetail[key]));
      if (!_.isEqual(formValue, part)) {
        let isErrorsFound = true;
        Object.keys(formValue).map((data) => {
          if (!formValue[data] && isErrorsFound) {
            isErrorsFound = false;
            setIsErrors(true);
          }
        });
        if (isErrorsFound) setIsErrors(false);
        let ob = [{ ...formValue }];
        setConnectionHolderDetails(ob);
        trigger();
      }
    }
  }, [formValue]);

  useEffect(() => {
    let isClear = true;
    Object.keys(connectionHolderDetails?.[0])?.map((data) => {
      if (!connectionHolderDetails[0][data] && connectionHolderDetails[0][data] != false && isClear) isClear = false;
    });
    if (connectionHolderDetails?.[0]?.sameAsOwnerDetails || (isClear && Object.keys(connectionHolderDetails?.[0])?.length > 1)) {
      if (clearErrors) clearErrors("ConnectionHolderDetails");
    } else {
      trigger();
    }
  }, [connectionHolderDetails]);

  useEffect(() => {
    if (sameAsOwnerDetails) {
      if (clearErrors) clearErrors("ConnectionHolderDetails");
    } else {
      trigger();
    }
  }, [sameAsOwnerDetails]);

  useEffect(() => {
    if (Object.keys(errors).length && !_.isEqual(formState?.errors?.[config.key]?.type || {}, errors)) {
      if (setError) setError(config.key, { type: errors });
    } else if (!Object.keys(errors).length && formState?.errors?.[config.key]) {
      if (clearErrors) clearErrors(config.key);
    }
  }, [errors]);
  const validateEmail = (value) => {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-z.-]+\.(com|org|in)$/;
    const errors = sessionStorage.getItem("FORMSTATE_ERRORS");
    let formStateErros = typeof errors === "string" ? JSON.parse(errors) : {};
    if (!value || !value.trim() || emailPattern.test(value)) {
      if (clearErrors) clearErrors("emailId");

      if (
        formStateErros["ConnectionHolderDetails"] &&
        formStateErros["ConnectionHolderDetails"]?.type &&
        formStateErros["ConnectionHolderDetails"]?.type?.emailId
      ) {
        delete formStateErros["ConnectionHolderDetails"].type.emailId;
      }
      if (formStateErros["ConnectionHolderDetails"]?.type && Object.keys(formStateErros["ConnectionHolderDetails"].type).length === 0) {
        delete formStateErros["ConnectionHolderDetails"].type;
      }
      if (formStateErros["ConnectionHolderDetails"] && Object.keys(formStateErros["ConnectionHolderDetails"]).length === 0) {
        delete formStateErros["ConnectionHolderDetails"];
      }
      sessionStorage.setItem("FORMSTATE_ERRORS", JSON.stringify(formStateErros));

      return true;
    } else {
      if (setError)
        setError("emailId", {
          type: "manual",
          message: "email id error",
        });

      if (!formStateErros["ConnectionHolderDetails"]) {
        formStateErros["ConnectionHolderDetails"] = { type: {} };
      }
      if (!formStateErros["ConnectionHolderDetails"].type) {
        formStateErros["ConnectionHolderDetails"].type = {};
      }
      formStateErros["ConnectionHolderDetails"].type.emailId = {
        message: "please enter a valid emailId",
      };
      sessionStorage.setItem("FORMSTATE_ERRORS", JSON.stringify(formStateErros));

      return false;
    }
  };

  const checkifPrivacyValid = () => {
    if (window.location.href.includes("edit") || window.location.href.includes("modify")) return true;
    else return false;
  };
  const errorStyle = { width: "70%", marginLeft: "30%", fontSize: "12px", marginTop: "-21px" };
  const applicantType =
    formData?.ConnectionDetails?.[0]?.applicantType ||
    formData?.ConnectionDetails?.applicantType ||
    formData?.additionalDetails?.applicantType;
  const isAuthorizedRep = isAuthRep(applicantType, t);
  const cardTitle = isAuthorizedRep
    ? t("WS_APPLICANT_DETAILS_AUTHORIZED_REPRESENTATIVE") &&
      t("WS_APPLICANT_DETAILS_AUTHORIZED_REPRESENTATIVE") !== "WS_APPLICANT_DETAILS_AUTHORIZED_REPRESENTATIVE"
      ? t("WS_APPLICANT_DETAILS_AUTHORIZED_REPRESENTATIVE")
      : "Applicant Details / Authorized Representative"
    : t("WS_CONNECTION_HOLDER_DETAILS");
  return (
    <CollapsibleCardPage title={cardTitle} defaultOpen={true}>
      {/* <div className="field">
        <Controller
          control={control}
          name="sameAsOwnerDetails"
          defaultValue={sameAsOwnerDetails}
          isMandatory={true}
          render={(props) => (
            <CheckBox
              label={t("WS_SAME_AS_PROPERTY_OWNERS")}
              name={"sameAsOwnerDetails"}
              autoFocus={focusIndex.index === connectionHolderDetail?.key && focusIndex.type === "sameAsOwnerDetails"}
              errorStyle={localFormState.touched.sameAsOwnerDetails && errors?.sameAsOwnerDetails?.message ? true : false}
              onChange={(e) => {
                setSameAsOwnerDetails(e.target.checked);
                props.onChange(e.target.checked);
                setFocusIndex({ index: connectionHolderDetail?.key, type: "sameAsOwnerDetails" });
              }}
              checked={sameAsOwnerDetails}
              onBlur={props.onBlur}
            />
          )}
        />
      </div> */}

      {!sameAsOwnerDetails ? (
        <div className="formcomposer-section-grid">
          <div>
            <LabelFieldPair>
              <FieldLabelWithTooltip
                label={t("WS_OWN_DETAIL_NAME")}
                isMandatory={true}
                infoText={t("CORE_COMMON_FIRST_NAME_INFO_MSG")}
              />
              <Controller
                control={control}
                name="name"
                defaultValue={connectionHolderDetail?.name}
                rules={{
                  validate: (e) =>
                    !e || !e.trim()
                      ? t("REQUIRED_FIELD")
                      : e.includes("*") || /^[a-zA-Z\s]{1,50}$/.test(e)
                      ? true
                      : t("WS_NAME_ERROR_MESSAGE") || t("PT_NAME_ERROR_MESSAGE") || "Only alphabets are allowed",
                  required: t("REQUIRED_FIELD"),
                }}
                isMandatory={true}
                render={(props) => (
                  <div>
                    <TextInput
                      value={getValues("name") || ""}
                      autoFocus={focusIndex.index === connectionHolderDetail?.key && focusIndex.type === "name"}
                      errorStyle={localFormState.touched.name && errors?.name?.message ? true : false}
                      onChange={(e) => {
                        const val = e.target.value;
                        const cleanVal = val && val.includes("*") ? val : val.replace(/[^a-zA-Z\s]/g, "").slice(0, 50);
                        setName(cleanVal);
                        props.onChange(cleanVal);
                        setFocusIndex({ index: connectionHolderDetail?.key, type: "name" });
                      }}
                      labelStyle={{ marginTop: "unset" }}
                      onBlur={props.onBlur}
                      placeholder={t("WS_OWN_DETAIL_NAME")}
                    />
                    {checkifPrivacyValid() && (
                      <div>
                        <WrapUnMaskComponent
                          unmaskField={(e) => {
                            setName(e);
                            props.onChange(e);
                          }}
                          iseyevisible={getValues("name")?.includes("*") ? true : false}
                          privacy={{
                            uuid: connectionHolderDetail?.uuid,
                            fieldName: "name",
                            model: "WnSConnectionOwner",
                            loadData: {
                              serviceName: formData?.ConnectionDetails?.[0]?.water ? "/ws-services/wc/_search" : "/sw-services/swc/_search",
                              requestBody: {},
                              requestParam: {
                                tenantId: formData?.cpt?.details?.tenantId,
                                applicationNumber: formData?.ConnectionDetails?.[0]?.applicationNo,
                              },
                              jsonPath: formData?.ConnectionDetails?.[0]?.water
                                ? "WaterConnection[0].connectionHolders[0].name"
                                : "SewerageConnections[0].connectionHolders[0].name",
                              isArray: false,
                            },
                          }}
                        ></WrapUnMaskComponent>
                      </div>
                    )}
                  </div>
                )}
              />
            </LabelFieldPair>
            {localFormState.touched.name && errors?.name?.message && <CardLabelError style={errorStyle}>{errors?.name?.message}</CardLabelError>}
          </div>
          <div>
            <LabelFieldPair>
              <FieldLabelWithTooltip
                label={t("WS_OWN_DETAIL_MIDDLE_NAME")}
                isMandatory={false}
                infoText={t("CORE_COMMON_MIDDLE_NAME_INFO_MSG")}
              />
              <Controller
                control={control}
                name="middleName"
                defaultValue={connectionHolderDetail?.middleName}
                rules={{
                  validate: (e) =>
                    !e || !e.trim() || /^[a-zA-Z\s]{1,50}$/.test(e)
                      ? true
                      : t("WS_NAME_ERROR_MESSAGE") || t("PT_NAME_ERROR_MESSAGE") || "Only alphabets are allowed",
                }}
                render={(props) => (
                  <div>
                    <TextInput
                      value={getValues("middleName") || ""}
                      autoFocus={focusIndex.index === connectionHolderDetail?.key && focusIndex.type === "middleName"}
                      errorStyle={localFormState.touched.middleName && errors?.middleName?.message ? true : false}
                      onChange={(e) => {
                        const val = e.target.value;
                        const cleanVal = val.replace(/[^a-zA-Z\s]/g, "").slice(0, 50);
                        setMiddleName(cleanVal);
                        props.onChange(cleanVal);
                        setFocusIndex({ index: connectionHolderDetail?.key, type: "middleName" });
                      }}
                      labelStyle={{ marginTop: "unset" }}
                      onBlur={props.onBlur}
                      placeholder={t("WS_OWN_DETAIL_MIDDLE_NAME")}
                    />
                  </div>
                )}
              />
            </LabelFieldPair>
            {localFormState.touched.middleName && errors?.middleName?.message && (
              <CardLabelError style={errorStyle}>{errors?.middleName?.message}</CardLabelError>
            )}
          </div>
          <div>
            <LabelFieldPair>
              <FieldLabelWithTooltip
                label={t("WS_OWN_DETAIL_LAST_NAME")}
                isMandatory={false}
                infoText={t("CORE_COMMON_LAST_NAME_INFO_MSG")}
              />
              <Controller
                control={control}
                name="lastName"
                defaultValue={connectionHolderDetail?.lastName}
                rules={{
                  validate: (e) =>
                    !e || !e.trim() || /^[a-zA-Z\s]{1,50}$/.test(e)
                      ? true
                      : t("WS_NAME_ERROR_MESSAGE") || t("PT_NAME_ERROR_MESSAGE") || "Only alphabets are allowed",
                }}
                render={(props) => (
                  <div>
                    <TextInput
                      value={getValues("lastName") || ""}
                      autoFocus={focusIndex.index === connectionHolderDetail?.key && focusIndex.type === "lastName"}
                      errorStyle={localFormState.touched.lastName && errors?.lastName?.message ? true : false}
                      onChange={(e) => {
                        const val = e.target.value;
                        const cleanVal = val.replace(/[^a-zA-Z\s]/g, "").slice(0, 50);
                        setLastName(cleanVal);
                        props.onChange(cleanVal);
                        setFocusIndex({ index: connectionHolderDetail?.key, type: "lastName" });
                      }}
                      labelStyle={{ marginTop: "unset" }}
                      onBlur={props.onBlur}
                      placeholder={t("WS_OWN_DETAIL_LAST_NAME")}
                    />
                  </div>
                )}
              />
            </LabelFieldPair>
            {localFormState.touched.lastName && errors?.lastName?.message && (
              <CardLabelError style={errorStyle}>{errors?.lastName?.message}</CardLabelError>
            )}
          </div>
          <div>
            <LabelFieldPair>
              <FieldLabelWithTooltip
                label={t("WS_CONN_HOLDER_OWN_DETAIL_GENDER_LABEL")}
                isMandatory={true}
                infoText={t("WS_GENDER_INFO_MSG")}
              />
              <div className="field">
                <Controller
                  control={control}
                  name={"gender"}
                  defaultValue={connectionHolderDetail?.gender}
                  rules={{ required: t("REQUIRED_FIELD") }}
                  isMandatory={true}
                  render={(props) => (
                    <div>
                      <Dropdown
                        className="form-field"
                        selected={getValues("gender")}
                        disable={false}
                        option={menu}
                        errorStyle={localFormState.touched.gender && errors?.gender?.message ? true : false}
                        select={(e) => {
                          setGender(e);
                          props.onChange(e);
                        }}
                        optionKey="i18nKey"
                        onBlur={props.onBlur}
                        t={t}
                        placeholder={t("WS_CONN_HOLDER_OWN_DETAIL_GENDER_LABEL")}
                      />
                      {checkifPrivacyValid() && (
                        <div>
                          <WrapUnMaskComponent
                            unmaskField={(e) => {
                              const r = { code: e, i18nKey: `COMMON_GENDER_${e}`, name: e };
                              setGender(r);
                              props.onChange(r);
                            }}
                            iseyevisible={gender?.i18nKey?.includes("*") ? true : false}
                            privacy={{
                              uuid: connectionHolderDetail?.uuid,
                              fieldName: "gender",
                              model: "WnSConnectionOwner",
                              loadData: {
                                serviceName: formData?.ConnectionDetails?.[0]?.water ? "/ws-services/wc/_search" : "/sw-services/swc/_search",
                                requestBody: {},
                                requestParam: {
                                  tenantId: formData?.cpt?.details?.tenantId,
                                  applicationNumber: formData?.ConnectionDetails?.[0]?.applicationNo,
                                },
                                jsonPath: formData?.ConnectionDetails?.[0]?.water
                                  ? "WaterConnection[0].connectionHolders[0].gender"
                                  : "SewerageConnections[0].connectionHolders[0].gender",
                                isArray: false,
                              },
                            }}
                          ></WrapUnMaskComponent>
                        </div>
                      )}
                    </div>
                  )}
                />
              </div>
            </LabelFieldPair>
            {localFormState.touched.gender && errors?.gender?.message && (
              <CardLabelError style={errorStyle}>{errors?.gender?.message}</CardLabelError>
            )}
          </div>

          {/* <div>
            <LabelFieldPair>
              <CardLabel>{`${t("WS_OWN_DETAIL_GUARDIAN_LABEL")}*`}</CardLabel>
              <div className="field">
                <Controller
                  control={control}
                  name="guardian"
                  defaultValue={connectionHolderDetail?.guardian}
                  rules={{
                    validate: (e) => ((e && getPattern("Name").test(e)) || !e || e.includes("*") ? true : t("ERR_DEFAULT_INPUT_FIELD_MSG")),
                    required: t("REQUIRED_FIELD"),
                  }}
                  isMandatory={true}
                  render={(props) => (
                    <div>
                      <TextInput
                        value={getValues("guardian") || ""}
                        autoFocus={focusIndex.index === connectionHolderDetail?.key && focusIndex.type === "guardian"}
                        errorStyle={localFormState.touched.guardian && errors?.guardian?.message ? true : false}
                        onChange={(e) => {
                          setGuardian(e.target.value);
                          props.onChange(e.target.value);
                          setFocusIndex({ index: connectionHolderDetail?.key, type: "guardian" });
                        }}
                        labelStyle={{ marginTop: "unset" }}
                        onBlur={props.onBlur}
                      />
                      {checkifPrivacyValid() && (
                        <div>
                          <WrapUnMaskComponent
                            unmaskField={(e) => {
                              setGuardian(e);
                              props.onChange(e);
                            }}
                            iseyevisible={getValues("guardian")?.includes("*") ? true : false}
                            privacy={{
                              uuid: connectionHolderDetail?.uuid,
                              fieldName: "fatherOrHusbandName",
                              model: "WnSConnectionOwner",
                              loadData: {
                                serviceName: formData?.ConnectionDetails?.[0]?.water ? "/ws-services/wc/_search" : "/sw-services/swc/_search",
                                requestBody: {},
                                requestParam: {
                                  tenantId: formData?.cpt?.details?.tenantId,
                                  applicationNumber: formData?.ConnectionDetails?.[0]?.applicationNo,
                                },
                                jsonPath: formData?.ConnectionDetails?.[0]?.water
                                  ? "WaterConnection[0].connectionHolders[0].fatherOrHusbandName"
                                  : "SewerageConnections[0].connectionHolders[0].fatherOrHusbandName",
                                isArray: false,
                              },
                            }}
                          ></WrapUnMaskComponent>
                        </div>
                      )}
                    </div>
                  )}
                />
              </div>
            </LabelFieldPair>
            {localFormState.touched.guardian && errors?.guardian?.message && (
              <CardLabelError style={errorStyle}>{errors?.guardian?.message}</CardLabelError>
            )}
          </div> */}
          {/* <div>
            <LabelFieldPair>
              <CardLabel>{`${t("WS_CONN_HOLDER_OWN_DETAIL_RELATION_LABEL")}*`}</CardLabel>
              <div className="field">
                <Controller
                  control={control}
                  name={"relationship"}
                  defaultValue={connectionHolderDetail?.relationship}
                  rules={{ required: t("REQUIRED_FIELD") }}
                  isMandatory={true}
                  render={(props) => (
                    <div>
                      <Dropdown
                        className="form-field"
                        selected={getValues("relationship")}
                        disable={false}
                        option={GuardianOptions}
                        errorStyle={localFormState.touched.relationship && errors?.relationship?.message ? true : false}
                        select={(e) => {
                          setRelationship(e);
                          props.onChange(e);
                        }}
                        optionKey="i18nKey"
                        onBlur={props.onBlur}
                        t={t}
                      />
                      {checkifPrivacyValid() && (
                        <div>
                          <WrapUnMaskComponent
                            unmaskField={(e) => {
                              const r = { code: e, i18nKey: `COMMON_MASTERS_OWNERTYPE_${e}`, name: e };
                              setRelationship(r);
                              props.onChange(r);
                            }}
                            iseyevisible={relationship?.i18nKey?.includes("*") ? true : false}
                            privacy={{
                              uuid: connectionHolderDetail?.uuid,
                              fieldName: "relationship",
                              model: "WnSConnection",
                              loadData: {
                                serviceName: formData?.ConnectionDetails?.[0]?.water ? "/ws-services/wc/_search" : "/sw-services/swc/_search",
                                requestBody: {},
                                requestParam: {
                                  tenantId: formData?.cpt?.details?.tenantId,
                                  applicationNumber: formData?.ConnectionDetails?.[0]?.applicationNo,
                                },
                                jsonPath: formData?.ConnectionDetails?.[0]?.water
                                  ? "WaterConnection[0].connectionHolders[0].relationship"
                                  : "SewerageConnections[0].connectionHolders[0].relationship",
                                isArray: false,
                              },
                            }}
                          ></WrapUnMaskComponent>
                        </div>
                      )}
                    </div>
                  )}
                />
              </div>
            </LabelFieldPair>
            {localFormState.touched.relationship && errors?.relationship?.message && (
              <CardLabelError style={errorStyle}>{errors?.relationship?.message}</CardLabelError>
            )}
          </div> */}
          <div>
            <LabelFieldPair>
              <FieldLabelWithTooltip
                label={t("CORE_COMMON_MOBILE_NUMBER")}
                isMandatory={true}
                infoText={t("PT_MOBILE_NUMBER_INFO_MSG")}
              />
              <div className="field">
                <Controller
                  control={control}
                  name="mobileNumber"
                  defaultValue={connectionHolderDetail?.mobileNumber}
                  rules={{
                    validate: (e) => {
                      if (!e || !e.trim()) return t("REQUIRED_FIELD");
                      if (e.includes("*")) return true;
                      if (/^[6-9]\d{9}$/.test(e)) return true;
                      return t("CORE_COMMON_PHONENO_INVALID") || "Please enter a valid 10-digit mobile number";
                    },
                    required: t("REQUIRED_FIELD"),
                  }}
                  //type="number"
                  isMandatory={true}
                  render={(props) => {
                    const mobileValue = getValues("mobileNumber");

                    return (
                      <div>
                        <MobileNumber
                          name="mobileNumber"
                          value={mobileValue || ""}
                          maxlength={10}
                          maxLength={10}
                          autoFocus={focusIndex.index === connectionHolderDetail?.key && focusIndex.type === "mobileNumber"}
                          errorStyle={localFormState.touched.mobileNumber && errors?.mobileNumber?.message}
                          onChange={(val) => {
                            const cleanVal = val && val.includes("*") ? val : (val || "").replace(/[^0-9]/g, "").slice(0, 10);
                            setMobileNumber(cleanVal);
                            props.onChange(cleanVal);
                            setFocusIndex({ index: connectionHolderDetail?.key, type: "mobileNumber" });
                            if (isWatsappSameAsMobile) {
                              setWatsAppMobileNumber(cleanVal);
                              setValue("watsAppMobileNumber", cleanVal, { shouldValidate: true });
                            }
                          }}
                          onBlur={props.onBlur}
                          hideSpan={false}
                          placeholder={t("CORE_COMMON_MOBILE_NUMBER")}
                        />

                        {checkifPrivacyValid() && (
                          <div>
                            <WrapUnMaskComponent
                              value={mobileValue} // ✅ FIXED
                              unmaskField={(e) => {
                                props.onChange(e);
                              }}
                              iseyevisible={mobileValue?.includes("*")}
                              privacy={{
                                uuid: connectionHolderDetail?.uuid,
                                fieldName: "connectionHoldersMobileNumber",
                                model: "WnSConnectionOwner",
                                loadData: {
                                  serviceName: formData?.ConnectionDetails?.[0]?.water ? "/ws-services/wc/_search" : "/sw-services/swc/_search",
                                  requestBody: {},
                                  requestParam: {
                                    tenantId: formData?.cpt?.details?.tenantId,
                                    applicationNumber: formData?.ConnectionDetails?.[0]?.applicationNo,
                                  },
                                  jsonPath: formData?.ConnectionDetails?.[0]?.water
                                    ? "WaterConnection[0].connectionHolders[0].mobileNumber"
                                    : "SewerageConnections[0].connectionHolders[0].mobileNumber",
                                  isArray: false,
                                },
                              }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  }}
                />
              </div>
            </LabelFieldPair>
            {localFormState.touched.mobileNumber && errors?.mobileNumber?.message && (
              <CardLabelError style={errorStyle}>{errors?.mobileNumber?.message}</CardLabelError>
            )}
          </div>
          <div>
            <LabelFieldPair>
              <FieldLabelWithTooltip
                label={t("CORE_COMMON_WHATSAPP_MOBILE_NUMBER")}
                isMandatory={true}
                infoText={t("WS_WHATSAPP_MOBILE_NUMBER_INFO_MSG")}
              />
              <div className="field">
                <Controller
                  control={control}
                  name="watsAppMobileNumber"
                  defaultValue={connectionHolderDetail?.watsAppMobileNumber}
                  rules={{
                    validate: (e) => {
                      if (!e || !e.trim()) return t("REQUIRED_FIELD");
                      if (e.includes("*")) return true;
                      if (/^[6-9]\d{9}$/.test(e)) return true;
                      return t("CORE_COMMON_PHONENO_INVALID") || "Please enter a valid 10-digit mobile number";
                    },
                    required: t("REQUIRED_FIELD"),
                  }}
                  //type="number"
                  isMandatory={true}
                  render={(props) => {
                    const watsAppmobileValue = getValues("watsAppMobileNumber");

                    return (
                      <div>
                        <MobileNumber
                          name="watsAppMobileNumber"
                          value={watsAppmobileValue || ""}
                          maxlength={10}
                          maxLength={10}
                          autoFocus={focusIndex.index === connectionHolderDetail?.key && focusIndex.type === "watsAppMobileNumber"}
                          errorStyle={localFormState.touched.watsAppMobileNumber && errors?.watsAppMobileNumber?.message}
                          onChange={(val) => {
                            const cleanVal = val && val.includes("*") ? val : (val || "").replace(/[^0-9]/g, "").slice(0, 10);
                            setWatsAppMobileNumber(cleanVal);
                            props.onChange(cleanVal);
                            setFocusIndex({ index: connectionHolderDetail?.key, type: "watsAppMobileNumber" });
                          }}
                          onBlur={props.onBlur}
                          hideSpan={false}
                          placeholder={t("CORE_COMMON_WHATSAPP_MOBILE_NUMBER")}
                          disable={isWatsappSameAsMobile}
                        />

                        {checkifPrivacyValid() && (
                          <div>
                            <WrapUnMaskComponent
                              value={watsAppmobileValue} // ✅ FIXED
                              unmaskField={(e) => {
                                props.onChange(e);
                              }}
                              iseyevisible={watsAppmobileValue?.includes("*")}
                              privacy={{
                                uuid: connectionHolderDetail?.uuid,
                                fieldName: "connectionHoldersMobileNumber",
                                model: "WnSConnectionOwner",
                                loadData: {
                                  serviceName: formData?.ConnectionDetails?.[0]?.water ? "/ws-services/wc/_search" : "/sw-services/swc/_search",
                                  requestBody: {},
                                  requestParam: {
                                    tenantId: formData?.cpt?.details?.tenantId,
                                    applicationNumber: formData?.ConnectionDetails?.[0]?.applicationNo,
                                  },
                                  jsonPath: formData?.ConnectionDetails?.[0]?.water
                                    ? "WaterConnection[0].connectionHolders[0].mobileNumber"
                                    : "SewerageConnections[0].connectionHolders[0].mobileNumber",
                                  isArray: false,
                                },
                              }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  }}
                />
                <div style={{ marginTop: "5px" }}>
                  <Controller
                    control={control}
                    name="isWatsappSameAsMobile"
                    defaultValue={isWatsappSameAsMobile}
                    render={(props) => (
                      <CheckBox
                        label={t("WS_SAME_AS_MOBILE_NUMBER")}
                        name={"isWatsappSameAsMobile"}
                        autoFocus={focusIndex.index === connectionHolderDetail?.key && focusIndex.type === "isWatsappSameAsMobile"}
                        errorStyle={localFormState.touched.isWatsappSameAsMobile && errors?.isWatsappSameAsMobile?.message ? true : false}
                        onChange={(e) => {
                          setIsWatsappSameAsMobile(e.target.checked);
                          props.onChange(e.target.checked);
                          setFocusIndex({ index: connectionHolderDetail?.key, type: "isWatsappSameAsMobile" });
                          if (e.target.checked) {
                            const currentMobile = getValues("mobileNumber") || mobileNumber;
                            setWatsAppMobileNumber(currentMobile);
                            setValue("watsAppMobileNumber", currentMobile, { shouldValidate: true });
                          } else {
                            setWatsAppMobileNumber("");
                            setValue("watsAppMobileNumber", "", { shouldValidate: true });
                          }
                        }}
                        checked={isWatsappSameAsMobile}
                        onBlur={props.onBlur}
                      />
                    )}
                  />
                </div>
              </div>
            </LabelFieldPair>
            {localFormState.touched.watsAppMobileNumber && errors?.watsAppMobileNumber?.message && (
              <CardLabelError style={errorStyle}>{errors?.watsAppMobileNumber?.message}</CardLabelError>
            )}
          </div>
          <div>
            <LabelFieldPair>
              <FieldLabelWithTooltip
                label={t("WS_EMAIL_ID")}
                isMandatory={false}
                infoText={t("CORE_COMMON_EMAIL_INFO_MSG")}
              />
              <div className="field">
                <Controller
                  control={control}
                  name="emailId"
                  defaultValue={connectionHolderDetail?.emailId}
                  rules={{
                    validate: (e) => ((e && getPattern("Email").test(e)) || !e ? true : t("ERR_DEFAULT_INPUT_FIELD_MSG")),
                  }}
                  isMandatory={false}
                  render={(props) => (
                    <div>
                      <TextInput
                        value={getValues("emailId") || ""}
                        autoFocus={focusIndex.index === connectionHolderDetail?.key && focusIndex.type === "emailId"}
                        errorStyle={localFormState.touched.emailId && errors?.emailId?.message ? true : false}
                        onChange={(e) => {
                          setEmailId(e.target.value);
                          props.onChange(e.target.value);
                          validateEmail(e.target.value);
                          setFocusIndex({ index: connectionHolderDetail?.key, type: "emailId" });
                        }}
                        labelStyle={{ marginTop: "unset" }}
                        onBlur={props.onBlur}
                        placeholder={t("WS_EMAIL_ID")}
                      />
                      {checkifPrivacyValid() && (
                        <div>
                          <WrapUnMaskComponent
                            unmaskField={(e) => {
                              setEmailId(e);
                              props.onChange(e);
                            }}
                            iseyevisible={getValues("emailId")?.includes("*") ? true : false}
                            privacy={{
                              uuid: connectionHolderDetail?.uuid,
                              fieldName: "emailId",
                              model: "WnSConnectionOwner",
                              loadData: {
                                serviceName: formData?.ConnectionDetails?.[0]?.water ? "/ws-services/wc/_search" : "/sw-services/swc/_search",
                                requestBody: {},
                                requestParam: {
                                  tenantId: formData?.cpt?.details?.tenantId,
                                  applicationNumber: formData?.ConnectionDetails?.[0]?.applicationNo,
                                },
                                jsonPath: formData?.ConnectionDetails?.[0]?.water
                                  ? "WaterConnection[0].connectionHolders[0].emailId"
                                  : "SewerageConnections[0].connectionHolders[0].emailId",
                                isArray: false,
                              },
                            }}
                          ></WrapUnMaskComponent>
                        </div>
                      )}
                    </div>
                  )}
                />
              </div>
            </LabelFieldPair>
            {localFormState.touched.emailId && errors?.emailId?.message && (
              <CardLabelError style={errorStyle}>{errors?.emailId?.message}</CardLabelError>
            )}
          </div>
        </div>
      ) : null}
    </CollapsibleCardPage>
  );
};
export default WSConnectionHolderDetails;
