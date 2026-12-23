import React, { useState, useEffect } from "react";
import { Loader, Dropdown, FormStep, CardLabel, LabelFieldPair, RadioOrSelect } from "@djb25/digit-ui-react-components";
import Timeline from "../components/TLTimelineInFSM";
import { useLocation } from "react-router-dom";

const SelectPropertySubtype = ({ config, onSelect, t, userType, formData, isInline }) => {
  const { pathname: url } = useLocation();
  let property = null;
  try {
    const rawProperty = sessionStorage?.getItem("Digit_FSM_PT");
    property = rawProperty && rawProperty !== "undefined" ? JSON.parse(rawProperty) : null;
  } catch (e) {
    property = null;
  }
  const select = (items) => items.map((item) => ({ ...item, i18nKey: t(item.i18nKey) }));
  const stateId = Digit.ULBService.getStateId();
  const { isLoading: propertySubtypesDataLoading, data: propertySubtypesData } = Digit.Hooks.fsm.useMDMS(stateId, "FSM", "PropertySubtype", {
    select,
  });

  const [subtype, setSubtype] = useState();

  const [subtypeOptions, setSubtypeOptions] = useState([]);
  const rawPropertyType =
    formData?.propertyType ||
    formData?.cpt?.details?.usageCategory ||
    property?.propertyDetails?.usageCategory ||
    property?.usageCategory;
  const propertyType =
    typeof rawPropertyType === "string" ? rawPropertyType.split(".")[0].toUpperCase() : rawPropertyType;
  const rawCptSubtype =
    formData?.cpt?.details?.propertyType ||
    property?.propertyDetails?.propertyType ||
    property?.propertyType;

  useEffect(() => {
    if (!propertySubtypesDataLoading && propertySubtypesData) {
      const targetPropType = propertyType?.code || propertyType;
      const existingCode = formData?.subtype?.code || formData?.subtype;
      let preFillSubtype = existingCode
        ? propertySubtypesData.find((subType) => subType.code === existingCode)
        : null;

      if (!preFillSubtype && rawCptSubtype && typeof rawCptSubtype === "string") {
        const normTarget = rawCptSubtype.replace(/[._\s-]/g, "").toLowerCase();
        const candidates = targetPropType
          ? propertySubtypesData.filter((item) => item.propertyType === targetPropType)
          : propertySubtypesData;
        preFillSubtype =
          candidates.find((sub) => {
            const codeTail = (sub.code?.split(".").pop() || "").replace(/[._\s-]/g, "").toLowerCase();
            const nameNorm = (sub.name || "").replace(/[._\s-]/g, "").toLowerCase();
            const fullCode = (sub.code || "").replace(/[._\s-]/g, "").toLowerCase();
            return (
              sub.code?.toLowerCase() === rawCptSubtype.toLowerCase() ||
              codeTail === normTarget ||
              nameNorm === normTarget ||
              fullCode === `${(targetPropType || "").toLowerCase()}${normTarget}`
            );
          }) ||
          candidates.find((sub) => {
            const codeTail = (sub.code?.split(".").pop() || "").replace(/[._\s-]/g, "").toLowerCase();
            const nameNorm = (sub.name || "").replace(/[._\s-]/g, "").toLowerCase();
            return (
              (codeTail && (normTarget.includes(codeTail) || codeTail.includes(normTarget))) ||
              (nameNorm && (normTarget.includes(nameNorm) || nameNorm.includes(normTarget)))
            );
          });
      }

      if (preFillSubtype && (!targetPropType || preFillSubtype.code.split(".")[0] === targetPropType)) {
        setSubtype(preFillSubtype);
        if (userType === "employee" && formData?.subtype !== preFillSubtype.code) {
          onSelect(config.key, preFillSubtype.code);
        }
      } else {
        setSubtype(null);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [propertyType, formData?.subtype, rawCptSubtype, propertySubtypesData]);

  useEffect(() => {
    console.log("propertyType2222", propertyType);
    if (!propertySubtypesDataLoading && propertyType) {
      const subTypes = propertySubtypesData.filter((item) => item.propertyType === (propertyType?.code || propertyType));
      setSubtypeOptions(subTypes);
    }
  }, [propertyType, propertySubtypesDataLoading, propertySubtypesData]);

  const selectedValue = (value) => {
    setSubtype(value);
  };

  const goNext = () => {
    sessionStorage.removeItem("Digit.total_amount");
    onSelect(config.key, subtype);
  };

  function selectedSubType(value) {
    setSubtype(value);
    onSelect(config.key, value.code);
  }

  if (propertySubtypesDataLoading) {
    return <Loader />;
  }

  // const subtypeOptions = useMemo(() => {
  //   return propertySubtypesData.filter((item) => item.propertyType === (propertyType?.code || propertyType));
  // }, [propertyType])

  if (userType === "employee") {
    const sortedSubtypes = [...(subtypeOptions || [])].sort((a, b) =>
      (a?.name || a?.i18nKey || a?.code || "").localeCompare(b?.name || b?.i18nKey || b?.code || ""),
    );
    const dropdown = (
      <Dropdown
        option={sortedSubtypes}
        optionKey="i18nKey"
        id="propertySubType"
        selected={subtype}
        select={selectedSubType}
        t={t}
        disable={!(url.includes("/modify-application/") || url.includes("/new-application"))}
      />
    );
    if (!isInline && config?.label) {
      return (
        <LabelFieldPair>
          <CardLabel className="card-label-smaller">
            {t(config.label)}
            {config.isMandatory ? <span className="check-page-link-button"> * </span> : null}
          </CardLabel>
          <div className="field">{dropdown}</div>
        </LabelFieldPair>
      );
    }
    return dropdown;
  } else {
    return (
      <React.Fragment>
        <Timeline currentStep={1} flow="APPLY" />
        <FormStep config={config} onSelect={goNext} isDisabled={!subtype} t={t}>
          <LabelFieldPair>
            <CardLabel className="card-label-smaller">
              {t("CS_FILE_APPLICATION_PROPERTY_SUBTYPE_LABEL")}
              <span className="check-page-link-button"> * </span>
            </CardLabel>
            <div className="field">
              <RadioOrSelect
                options={[...(subtypeOptions || [])].sort((a, b) =>
                  (a?.name || a?.i18nKey || a?.code || "").localeCompare(b?.name || b?.i18nKey || b?.code || ""),
                )}
                selectedOption={subtype}
                optionKey="i18nKey"
                onSelect={selectedValue}
                t={t}
              />
            </div>
          </LabelFieldPair>
        </FormStep>
      </React.Fragment>
    );
  }
};

export default SelectPropertySubtype;
