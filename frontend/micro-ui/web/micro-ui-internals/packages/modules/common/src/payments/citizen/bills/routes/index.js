import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { BillList } from "./my-bills/my-bills";
import BillDetails from "./bill-details/bill-details";
import { BackButton } from "@djb25/digit-ui-react-components";

const BillRoutes = ({ billsList, paymentRules, businessService }) => {
  const { pathname: currentPath } = useLocation();

  return (
    <React.Fragment>
      {/* <BackButton /> */}
      <Routes>
        <Route index element={<BillList {...{ billsList, currentPath, paymentRules, businessService }} />} />
        <Route path=":consumerCode" element={<BillDetails {...{ paymentRules, businessService }} />} />
      </Routes>
    </React.Fragment>
  );
};

export default BillRoutes;
