import React, { useState } from "react";
import { FormStep, VerticalTimeline } from "@djb25/digit-ui-react-components";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const FstpAddVehicle = ({ onSelect }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [vehicleNumber, setVehicleNumber] = useState("");

  let inputs = {
    texts: {
      header: t("ES_FSM_ADD_VEHICLE_LOG"),
      cardText: "",
      submitBarLabel: "CS_COMMON_NEXT",
    },
    inputs: [
      {
        label: t("ES_FSM_VEHICLE_NUMBER"),
        type: "text",
        name: "vehicleNumber",
        validation: {
          // "pattern": "[a-zA-Z0-9 ]{1,20}",
          pattern: `[A-Z]{2}[0-9]{2}[A-Z]{0,2}[0-9]{4}`,
          title: t("ES_FSM_VEHICLE_FORMAT_TIP"),
        },
      },
    ],
    key: "vehicleNumber",
  };

  const onSubmit = (data) => {
    navigate(`/digit-ui/employee/fsm/fstp-fsm-request/${data.vehicleNumber.trim()}`);
  };

  function onChange(e) {
    setVehicleNumber(e.target.value.trim());
  }

  return (
    <React.Fragment>
      <VerticalTimeline
        config={[
          {
            route: "fstp-add-vehicle",
            timeLine: [{ actions: t("ES_FSM_ADD_VEHICLE_LOG"), currentStep: 1 }],
          },
        ]}
        currentActiveIndex={0}
        showFinalStep={false}
      />
      <div style={{ flex: "1", overflowY: "auto" }}>
        <FormStep config={inputs} onChange={onChange} onSelect={onSubmit} t={t} isDisabled={!vehicleNumber} textInputStyle={{ maxWidth: "540px" }} />
        <FormStep
          config={inputs}
          onChange={onChange}
          onSelect={onSubmit}
          t={t}
          isDisabled={!vehicleNumber}
          textInputStyle={{ maxWidth: "540px" }}
        />
      </div>
    </React.Fragment>
  );
};

export default FstpAddVehicle;
