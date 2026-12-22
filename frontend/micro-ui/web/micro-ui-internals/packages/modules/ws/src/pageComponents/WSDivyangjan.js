import { RadioButtons, LabelFieldPair, CardLabel, CollapsibleCardPage, FormStep, FieldLabelWithTooltip } from "@djb25/digit-ui-react-components";
import React, { useEffect, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

const isAuthRep = (type, t) => {
  if (!type) return false;
  const candidates = [typeof type === "string" ? type : "", type?.code, type?.name, type?.i18nKey, type?.i18nKey && t ? t(type.i18nKey) : ""].filter(
    Boolean,
  );
  return candidates.some((cand) => {
    const s = String(cand).toLowerCase();
    return s.includes("authorized") || s.includes("representative");
  });
};

const WSDivyangjan = ({ config, onSelect, userType, formData }) => {
  const { t } = useTranslation();
  const applicantType =
    formData?.ConnectionDetails?.[0]?.applicantType || formData?.ConnectionDetails?.applicantType || formData?.additionalDetails?.applicantType;
  const isAuthorizedRep = isAuthRep(applicantType, t);

  const { control, watch } = useForm({
    defaultValues: {
      isDivyangjan: !!(formData?.disability?.isDivyangjan || formData?.additionalDetails?.isDivyangjan),
    },
  });

  const formValue = watch();
  const onSelectRef = useRef(onSelect);
  const goNext = () => onSelect(config.key, { isDivyangjan: !!formValue.isDivyangjan });
  const onSkip = () => onSelect();

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    if (userType === "employee") {
      const currentVal = formData?.[config.key]?.isDivyangjan;
      const newVal = isAuthorizedRep ? false : !!formValue.isDivyangjan;
      if (currentVal !== newVal) {
        onSelectRef.current(config.key, { isDivyangjan: newVal });
      }
    }
  }, [config.key, formValue.isDivyangjan, userType, formData?.[config.key]?.isDivyangjan, isAuthorizedRep]);

  if (isAuthorizedRep) {
    return null;
  }
  const content = (
    <CollapsibleCardPage
      title={
        t("WS_DIVYANGJAN_INFORMATION") && t("WS_DIVYANGJAN_INFORMATION") !== "WS_DIVYANGJAN_INFORMATION"
          ? t("WS_DIVYANGJAN_INFORMATION")
          : "Divyangjan Information"
      }
      defaultOpen={true}
    >
      <div className="formcomposer-section-grid">
        <LabelFieldPair>
          <FieldLabelWithTooltip
            label={t("Are you a Divyangjan/Person with Disability?")}
            isMandatory={false}
            infoText={t("WS_DIVYANGJAN_INFO_MSG")}
          />
          <div className="field">
            <Controller
              control={control}
              name="isDivyangjan"
              render={({ field: props }) => (
                <RadioButtons
                  className="form-field"
                  style={{ display: "flex", gap: "2rem", alignItems: "center" }}
                  name="isDivyangjanRadio"
                  options={[
                    { i18nKey: "CORE_COMMON_YES", code: true },
                    { i18nKey: "CORE_COMMON_NO", code: false },
                  ]}
                  optionsKey="i18nKey"
                  selectedOption={props.value ? { i18nKey: "CORE_COMMON_YES", code: true } : { i18nKey: "CORE_COMMON_NO", code: false }}
                  onSelect={(e) => props.onChange(e.code)}
                  t={t}
                />
              )}
            />
          </div>
        </LabelFieldPair>
      </div>
    </CollapsibleCardPage>
  );

  return userType === "citizen" ? (
    <FormStep t={t} config={config} onSelect={goNext} onSkip={onSkip}>
      {content}
    </FormStep>
  ) : (
    content
  );
};

export default WSDivyangjan;
