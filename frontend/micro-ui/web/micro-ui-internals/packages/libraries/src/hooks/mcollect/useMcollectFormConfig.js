import React from "react";
import { useQuery } from "@tanstack/react-query";
import { MdmsService } from "../../services/elements/MDMS";

const useMcollectFormConfig = {

  getFormConfig: (tenantId, config) =>
  useQuery({ queryKey:
    [tenantId, "FORM_CONFIG"], queryFn:
    () =>
    MdmsService.getDataByCriteria(
      tenantId,
      {
        details: {
          tenantId: tenantId,
          moduleDetails: [
          {
            moduleName: "mCollect",
            masterDetails: [
            {
              name: "CreateFieldsConfig"
            }]

          }]

        }
      },
      "mCollect"
    ),
    select: (d) => d.mCollect.CreateFieldsConfig, ...config }
  )
};

export default useMcollectFormConfig;
