import React, { Fragment } from "react";
import { CardLabelError, SearchField, TextInput, MobileNumber } from "@djb25/digit-ui-react-components";
import { useTranslation } from "react-i18next";

const SearchFormFieldsComponents = ({ registerRef, searchFormState }) => {
  const { t } = useTranslation();
  const propsForMobileNumber = {
    maxlength: 10,
    pattern: "[6-9][0-9]{9}",
    title: t("ES_SEARCH_APPLICATION_MOBILE_INVALID"),
    componentInFront: "+91",
  };
  let validation = {};
  const applicationNumberRegistration = registerRef("applicationNumber");
  const consumerCodeRegistration = registerRef("consumerCode");
  const mobileNumberRegistration = registerRef("mobileNumber");

  const setRegisteredRef = (registration) => (element) => {
    if (typeof registration.ref === "function") registration.ref(element);
    else if (registration.ref) registration.ref.current = element;
  };

  return (
    <>
      <SearchField className="wns-search-field">
        <label>{t("BILLAMEND_APPLICATIONNO")}</label>
        <TextInput
          name="applicationNumber"
          inputRef={setRegisteredRef(applicationNumberRegistration)}
          onChange={applicationNumberRegistration.onChange}
          onBlur={applicationNumberRegistration.onBlur}
          {...(validation = {
            isRequired: false,
            pattern: "^[a-zA-Z0-9-_\/]*$",
            type: "text",
            title: t("ERR_INVALID_APPLICATION_NO"),
          })}
        />
      </SearchField>
      <SearchField className="wns-search-field">
        <label>{t("BILLAMEND_CONSUMER_NO")}</label>
        <TextInput
          name="consumerCode"
          inputRef={setRegisteredRef(consumerCodeRegistration)}
          onChange={consumerCodeRegistration.onChange}
          onBlur={consumerCodeRegistration.onBlur}
          {...(validation = {
            isRequired: false,
            pattern: "^[a-zA-Z0-9\/-]*$",
            type: "text",
            title: t("ERR_INVALID_CONSUMER_NO"),
          })}
        />
      </SearchField>
      <SearchField className="wns-search-field">
        <label>{t("CORE_COMMON_MOBILE_NUMBER")}</label>
        <MobileNumber
          name="mobileNumber"
          type="number"
          inputRef={setRegisteredRef(mobileNumberRegistration)}
          onChange={mobileNumberRegistration.onChange}
          onBlur={mobileNumberRegistration.onBlur}
          {...propsForMobileNumber}
        />
        {searchFormState?.errors?.["mobileNumber"]?.message ? (
          <CardLabelError>{searchFormState?.errors?.["mobileNumber"]?.message}</CardLabelError>
        ) : null}
      </SearchField>
    </>
  );
};

export default SearchFormFieldsComponents;
