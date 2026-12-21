import {
  ActionBar,
  CardLabel,
  CloseSvg,
  DatePicker,
  Label,
  LabelFieldPair,
  MobileNumber,
  SubmitBar,
  TextInput,
} from "@djb25/digit-ui-react-components";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

const SearchApplication = ({ onSearch, type, onClose, searchFields, searchParams, isInboxPage, defaultSearchParams }) => {
  const { t } = useTranslation();
  const { register, handleSubmit, reset, watch, control } = useForm({
    defaultValues: searchParams,
  });
  const mobileView = innerWidth <= 640;
  const onSubmitInput = (data) => {
    if (!data.mobileNumber) {
      delete data.mobileNumber;
    }
    data.delete = [];
    searchFields.forEach((field) => {
      if (!data[field.name]) data.delete.push(field.name);
    });
    onSearch(data);
    if (type === "mobile") {
      onClose();
    }
  };

  function clearSearch() {
    const resetValues = searchFields.reduce((acc, field) => ({ ...acc, [field?.name]: "" }), {});
    reset(resetValues);
    const _newParams = { ...searchParams };
    _newParams.delete = [];
    searchFields.forEach((e) => {
      _newParams.delete.push(e?.name);
    });
    onSearch({ ..._newParams });
  }

  return (
    <form id="search-form" onSubmit={handleSubmit(onSubmitInput)}>
      <React.Fragment>
        <div className="search-container" style={{ width: "auto" }}>
          <div className="search-form-wrapper">
            {(type === "mobile" || mobileView) && (
              <div className="complaint-header" style={{ display: "flex", justifyContent: "space-between" }}>
                <h2>{t("ES_COMMON_SEARCH_BY")}</h2>
                <span onClick={onClose}>
                  <CloseSvg />
                </span>
              </div>
            )}
            <div style={!mobileView ? { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", alignItems: "end" } : {}}>
              {searchFields
                ?.filter((e) => true)
                ?.map((input, index) => {
                  if (input.name === "phone") {
                    return (
                      <LabelFieldPair key={index}>
                        <CardLabel>{input.label}</CardLabel>
                        <Controller
                          name={input.name}
                          control={control}
                          defaultValue=""
                          render={({ field }) => (
                            <MobileNumber {...input} inputRef={field.ref} value={field.value || ""} onChange={field.onChange} onBlur={field.onBlur} />
                          )}
                        />
                      </LabelFieldPair>
                    );
                  }

                  const { ref: inputRef, ...registerProps } = input.type !== "date" ? register(input.name) : {};

                  return (
                    <div key={index} className="input-fields">
                      <LabelFieldPair>
                        <CardLabel>{input.label}</CardLabel>
                        {input.type !== "date" ? (
                          <div className="field-container">
                            {input?.componentInFront ? (
                              <span className="employee-card-input employee-card-input--front phone-country-code">{input?.componentInFront}</span>
                            ) : null}
                            <TextInput
                              {...input}
                              {...registerProps}
                              inputRef={inputRef}
                              className="field desktop-w-full"
                              watch={watch}
                              shouldUpdate={true}
                            />
                          </div>
                        ) : (
                          <Controller
                            render={({ field }) => <DatePicker date={field.value} onChange={field.onChange} />}
                            name={input.name}
                            control={control}
                            defaultValue={null}
                          />
                        )}{" "}
                      </LabelFieldPair>
                    </div>
                  );
                })}
            </div>
            {!mobileView && (
              <div className="formcomposer-section-button" style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "24px" }}>
                <div className="generic-button clear-search">
                  <p onClick={clearSearch}>{t(`HR_COMMON_CLEAR_SEARCH`)}</p>
                </div>
                <SubmitBar className="generic-button" label={t("HR_COMMON_SEARCH")} submit={true} form="search-form" />
              </div>
            )}
            {mobileView && (
              <div className="formcomposer-section-button">
                <div className="generic-button clear-search">
                  <p onClick={clearSearch}>{t(`HR_COMMON_CLEAR_SEARCH`)}</p>
                </div>
                <SubmitBar className="generic-button" label={t("HR_COMMON_SEARCH")} submit={true} form="search-form" />
              </div>
            )}
            {/* <div className="inbox-action-container">
              {type === "desktop" && !mobileView && (
                <button onClick={clearSearch} className="clear-search generic-button">
                  {t("HR_COMMON_CLEAR_SEARCH")}
                </button>
              )}
              {type === "desktop" && !mobileView && (
                <SubmitBar style={{ marginTop: "unset" }} className="submit-bar-search generic-button" label={t("ES_COMMON_SEARCH")} submit />
              )}
            </div> */}
          </div>
        </div>
        {(type === "mobile" || mobileView) && (
          <ActionBar className="clear-search-container">
            <button className="clear-search" style={{ flex: 1, margin: 0 }} onClick={clearSearch}>
              {t("HR_COMMON_CLEAR_SEARCH")}
            </button>
            <SubmitBar label={t("HR_COMMON_SEARCH")} style={{ flex: 1 }} submit={true} />
          </ActionBar>
        )}
      </React.Fragment>
    </form>
  );
};

export default SearchApplication;
