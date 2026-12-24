import React, { Fragment } from "react";
import { TextInput, SubmitBar, SearchField, MobileNumber } from "@djb25/digit-ui-react-components";

const SearchFields = ({ register, control, reset, tenantId, t, hideSubmitButton = false }) => {
  const propsForMobileNumber = {
    maxlength: 10,
    pattern: "[6-9][0-9]{9}",
    title: t("ES_SEARCH_APPLICATION_MOBILE_INVALID"),
    componentInFront: "+91",
  };

  const propsForOldConnectionNumberNpropertyId = {
    pattern: "[A-Za-z]{2}-[A-Za-z]{2}-[0-9]{4}-[0-9]{4}-[0-9]{2}-[0-9]{2}-[0-9]{6}|[A-Za-z]{2}-[A-Za-z]{2}-[0-9]{4}-[0-9]{2}-[0-9]{2}-[0-9]{6}",
    title: t("ERR_DEFAULT_INPUT_FIELD_MSG"),
  };
  const connNoReg = register("connectionNumber");
  const oldConnNoReg = register("oldConnectionNumber");
  const propertyIdReg = register("propertyId");
  const mobileNoReg = register("mobileNumber");
  let validation = {};
  return (
    <Fragment>
      <SearchField>
        <label>{t("WS_MYCONNECTIONS_CONSUMER_NO")}</label>
        <TextInput
          name={connNoReg.name}
          inputRef={connNoReg.ref}
          onChange={connNoReg.onChange}
          onBlur={connNoReg.onBlur}
          {...(validation = {
            isRequired: false,
            pattern: "^[a-zA-Z0-9/-]*$",
            type: "text",
            title: t("ERR_INVALID_CONSUMER_NO"),
          })}
        />
      </SearchField>
      <SearchField>
        <label>{t("WS_SEARCH_CONNNECTION_OLD_CONSUMER_LABEL")}</label>
        <TextInput
          name={oldConnNoReg.name}
          inputRef={oldConnNoReg.ref}
          onChange={oldConnNoReg.onChange}
          onBlur={oldConnNoReg.onBlur}
          {...propsForOldConnectionNumberNpropertyId}
        />
      </SearchField>
      <SearchField>
        <label>{t("WS_PROPERTY_ID_LABEL")}</label>
        <TextInput
          name={propertyIdReg.name}
          inputRef={propertyIdReg.ref}
          onChange={propertyIdReg.onChange}
          onBlur={propertyIdReg.onBlur}
          {...propsForOldConnectionNumberNpropertyId}
        />
      </SearchField>
      <SearchField>
        <label>{t("WS_HOME_SEARCH_RESULTS_OWN_MOB_LABEL")}</label>
        <MobileNumber
          name={mobileNoReg.name}
          inputRef={mobileNoReg.ref}
          onChange={(val) => mobileNoReg.onChange({ target: { name: mobileNoReg.name, value: val } })}
          onBlur={mobileNoReg.onBlur}
          {...propsForMobileNumber}
        />
      </SearchField>
      {!hideSubmitButton && (
        <SearchField className="submit">
          <SubmitBar label={t("WS_SEARCH_CONNECTION_SEARCH_BUTTON")} submit />
          <p
            onClick={() => {
              reset({
                searchType: "CONNECTION",
                mobileNumber: "",
                offset: 0,
                limit: 10,
                sortBy: "commencementDate",
                sortOrder: "DESC",
                propertyId: "",
                connectionNumber: "",
                oldConnectionNumber: "",
              });
            }}
          >
            {t("WS_SEARCH_CONNECTION_RESET_BUTTON")}
          </p>
        </SearchField>
      )}
    </Fragment>
  );
};
export default SearchFields;
