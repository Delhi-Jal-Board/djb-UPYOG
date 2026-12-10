import React, { useState } from "react";
import { useForm } from "react-hook-form";
import PropTypes from "prop-types";

import TextArea from "../atoms/TextArea";
// import TextInput from "../atoms/TextInput";
import CardLabel from "../atoms/CardLabel";
import Rating from "../atoms/Rating";
import CheckBox from "../atoms/CheckBox";
import Card from "../atoms/Card";
import CardHeader from "../atoms/CardHeader";
import SubmitBar from "../atoms/SubmitBar";
import RadioButtons from "../atoms/RadioButtons";
import Dropdown from "../atoms/Dropdown";

const RatingCard = ({ config, onSelect, t }) => {
  const { register, watch, handleSubmit } = useForm();
  const [comments, setComments] = useState("");
  const [rating, setRating] = useState(0);
  const [checkedValues, setCheckedValues] = useState({});
  // const [textInput, setTextInput] = useState(0);

  const onSubmit = (data) => {
    onSelect({ ...data, ...checkedValues, rating });
  };

  const handleCheckboxChange = (fieldKey, value) => {
    setCheckedValues((prev) => {
      const current = prev[fieldKey] || [];
      const updated = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
      return { ...prev, [fieldKey]: updated };
    });
  };

  const feedback = (e, ref, index) => {
    setRating(index);
  };

  const segments = config.inputs?.map((input, index) => {
    if (input.type === "rate") {
      return (
        <div key={index} style={{ marginBottom: "20px" }}>
          <CardLabel style={{ marginBottom: "8px", fontWeight: "600" }}>{t(input.label)}</CardLabel>
          {input?.error}
          <Rating
            currentRating={rating}
            maxRating={input.maxRating}
            starStyles={{ cursor: "pointer" }}
            onFeedback={(e, ref, i) => feedback(e, ref, i)}
          />
        </div>
      );
    }

    if (input.type === "checkbox") {
      const fieldKey = input.name || input.label;
      const selectedList = checkedValues[fieldKey] || [];
      return (
        <div key={index} style={{ marginBottom: "20px" }}>
          <CardLabel style={{ marginBottom: "8px", fontWeight: "600" }}>{t(input.label)}</CardLabel>
          {input?.error}
          {input.checkLabels &&
            input.checkLabels.map((label, idx) => (
              <CheckBox
                style={{ marginBottom: "10px", paddingTop: "6px" }}
                key={idx}
                name={fieldKey}
                label={t(label)}
                value={label}
                checked={selectedList.includes(label)}
                onChange={() => handleCheckboxChange(fieldKey, label)}
              />
            ))}
        </div>
      );
    }

    if (input.type === "radio") {
      return (
        <div key={index} style={{ marginBottom: "20px" }}>
          <CardLabel style={{ marginBottom: "8px", fontWeight: "600" }}>{t(input.label)}</CardLabel>
          <RadioButtons options={input.checkLabels} onSelect={input.onSelect} selectedOption={input.selectedOption} t={t} />
        </div>
      );
    }

    if (input.type === "textarea") {
      return (
        <div key={index} style={{ marginBottom: "20px" }}>
          <CardLabel style={{ marginBottom: "8px", fontWeight: "600" }}>{t(input.label)}</CardLabel>
          <TextArea
            name={input.name}
            value={comments}
            style={{ width: "100%", minHeight: "96px" }}
            onChange={(e) => setComments(e.target.value)}
            inputRef={register}
          />
        </div>
      );
    }

    if (input.type === "dropDown") {
      return (
        <div key={index} style={{ marginBottom: "20px" }}>
          <CardLabel style={{ marginBottom: "8px", fontWeight: "600" }}>{t(input.label)}</CardLabel>
          <Dropdown
            option={input.checkLabels}
            optionKey="i18nKey"
            id="dropdown"
            selected={input.selectedOption}
            select={input.onSelect}
            t={t}
            disable={false}
            autoFocus={false}
          />
        </div>
      );
    }
  });
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Card style={{ padding: "24px" }}>
        <CardHeader style={{ marginBottom: "20px" }}>{t(config.texts.header)}</CardHeader>
        {segments}
        <div style={{ marginTop: "16px" }}>
          <SubmitBar label={t(config.texts.submitBarLabel)} submit={true} />
        </div>
      </Card>
    </form>
  );
};

RatingCard.propTypes = {
  config: PropTypes.object,
  onSubmit: PropTypes.func,
  t: PropTypes.func,
};

RatingCard.defaultProps = {
  config: {},
  onSubmit: undefined,
  t: (value) => value,
};

export default RatingCard;
