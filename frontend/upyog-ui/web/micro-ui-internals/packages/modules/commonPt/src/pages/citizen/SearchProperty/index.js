import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { config } from "./config";
import SearchPropertyComponent from "./searchProperty";

const SearchProperty = ({ onSelect }) => {
  const { t } = useTranslation();
  const location = useLocation();

  const search = location.search;
  const redirectToUrl = new URLSearchParams(search).get("redirectToUrl");

  const params = useMemo(
    () =>
      config.map((step) => {
        const texts = {};

        for (const key in step.texts) {
          texts[key] = t(step.texts[key]);
        }

        return { ...step, texts };
      }),
    [t],
  );

  return <SearchPropertyComponent config={params[0]} onSelect={onSelect} redirectToUrl={redirectToUrl} />;
};

export default SearchProperty;
