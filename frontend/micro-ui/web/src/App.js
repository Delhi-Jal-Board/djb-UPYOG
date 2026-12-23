import React from "react";

import { initPGRComponents, PGRReducers } from "@djb25/digit-ui-module-pgr";
import { initFSMComponents } from "@djb25/digit-ui-module-fsm";
import { PTModule, PTLinks, PTComponents, initPTComponents } from "@djb25/digit-ui-module-pt";
// import { MCollectModule, MCollectLinks, initMCollectComponents } from "@djb25/digit-ui-module-mcollect";
import { initDSSComponents } from "@djb25/digit-ui-module-dss";
import { PaymentModule, PaymentLinks, paymentConfigs } from "@djb25/digit-ui-module-common";
import { DigitUI, initCoreComponents } from "@djb25/digit-ui-module-core";
import { initLibraries } from "@djb25/digit-ui-libraries";
import { HRMSModule, initHRMSComponents } from "@djb25/digit-ui-module-hrms";
// import { TLModule, TLLinks, initTLComponents } from "@djb25/digit-ui-module-tl";
// import {
//   ChallanGenerationModule,
//   initChallanGenerationComponents,
//   ChallanReducers,
// } from "@djb25/digit-ui-module-challangeneration";
// import { initReceiptsComponents, ReceiptsModule } from "@djb25/digit-ui-module-receipts";
// import { initOBPSComponents } from "@djb25/digit-ui-module-obps";
// import { initNOCComponents } from "@djb25/digit-ui-module-noc";
import { initEngagementComponents } from "@djb25/digit-ui-module-engagement";
import { initWSComponents } from "@djb25/digit-ui-module-ws";
// import { initCustomisationComponents } from "./Customisations";
import { initCommonPTComponents } from "@djb25/digit-ui-module-commonpt";
import { initBillsComponents } from "@djb25/digit-ui-module-bills";
// import { PTRModule, PTRLinks, PTRComponents } from "@djb25/digit-ui-module-ptr";
import { ASSETComponents, ASSETLinks, ASSETModule } from "@djb25/digit-ui-module-asset";

// import { EWModule, EWLinks, EWComponents } from "@djb25/digit-ui-module-ew";

// import { CHBModule, CHBLinks, CHBComponents } from "@djb25/digit-ui-module-chb";
// import { ADSModule, ADSLinks, ADSComponents } from "@djb25/digit-ui-module-ads";
import { WTModule, WTLinks, WTComponents, initWTComponents } from "@djb25/digit-ui-module-wt";
import { VENDORComponents, VENDORLinks, VENDORModule } from "@djb25/digit-ui-module-vendor";
// import { PGRAIComponents, PGRAILinks, PGRAIModule } from "@upyog/upyog-ui-module-pgrai";
// import { ASSETV2Components, ASSETV2Links, ASSETV2Module } from "@nudmcdgnpm/upyog-ui-module-asset-v2";
// import { GISComponents, GISLinks, GISModule } from "@nudmcdgnpm/upyog-ui-module-gis";
// import { ESTComponents, ESTLinks, ESTModule } from "@nudmcdgnpm/upyog-ui-module-est";
// import { initNDCComponents, NDCReducers } from "@nudmcdgnpm/upyog-ui-module-ndc";
// import { GCModule, GCComponents } from "@nudmcdgnpm/upyog-ui-module-gc";
// import { FinanceModule, FinanceComponents } from "@djb25/digit-ui-module-finance";
import { initReportsComponents } from "@djb25/digit-ui-module-reports";
import { initEkycComponents, EkycModule } from "@djb25/digit-ui-module-ekyc";

// import "leaflet/dist/leaflet.css";
// import "leaflet-draw/dist/leaflet.draw.css";

initLibraries();

const enabledModules = [
  "Tqm",
  "PGR",
  "FSM",
  "Payment",
  "PT",
  "QuickPayLinks",
  "DSS",
  "NDSS",
  "MCollect",
  "HRMS",
  "EKYC",
  // "TL",
  // "Receipts",
  // "OBPS",
  // "NOC",
  "Engagement",
  "CommonPT",
  "WS",
  "Reports",
  "Bills",
  "SW",
  "BillAmendment",
  "FireNoc",
  "Birth",
  "Death",
  // "PTR",
  // "ADS",
  // "EW",
  // "CHB",
  "WT",
  "VENDOR",
  // "ChallanGeneration",
  "MT",
  // "PGRAI",
  "TP",
  // "ASSETV2",
  // "EST",
  // "GIS",
  // "NDC",
  // "GC",
  // "Finance",
];
window.Digit.ComponentRegistryService.setupRegistry({
  ...paymentConfigs,
  PTModule,
  PTLinks,
  PaymentModule,
  PaymentLinks,
  ...PTComponents,
  // MCollectLinks,
  // MCollectModule,
  // ChallanGenerationModule,
  HRMSModule,
  // TLModule,
  // TLLinks,
  // ReceiptsModule,
  // PTRModule,
  // PTRLinks,
  // ...PTRComponents,
  ASSETModule,
  EkycModule,
  ASSETLinks,
  ...ASSETComponents,
  // ADSLinks,
  // ADSModule,
  // ...ADSComponents,
  // EWModule,
  // EWLinks,
  // ...EWComponents,
  // CHBModule,
  // CHBLinks,
  // ...CHBComponents,
  WTModule,
  WTLinks,
  ...WTComponents,
  VENDORModule,
  VENDORLinks,
  ...VENDORComponents,
  // PGRAIModule,
  // PGRAILinks,
  // ...PGRAIComponents,
  // ...ASSETV2Components,
  // ASSETV2Links,
  // ASSETV2Module,
  // GISLinks,
  // GISModule,
  // ...GISComponents,
  // ESTModule,
  // ESTLinks,
  // ...ESTComponents,
  // ...GCComponents,
  // GCModule,
  // FinanceModule,
  // ...FinanceComponents,
});

initCoreComponents();
initPGRComponents();
initFSMComponents();
initDSSComponents();
// initMCollectComponents();
// initChallanGenerationComponents();
initHRMSComponents();
initEkycComponents();
// initTLComponents();
// initReceiptsComponents();
// initOBPSComponents();
// initNOCComponents();
initEngagementComponents();
initWSComponents();
initPTComponents();
initCommonPTComponents();
initBillsComponents();
// initNDCComponents();
initReportsComponents();
initWTComponents();
// initCustomisationComponents();

const moduleReducers = (initData) => ({
  pgr: PGRReducers(initData),
  // ndc: NDCReducers(initData),
  // challan: ChallanReducers(initData),
});

function App() {
  const stateCode =
    window.globalConfigs?.getConfig("STATE_LEVEL_TENANT_ID") || process.env.REACT_APP_STATE_LEVEL_TENANT_ID;

  if (!stateCode) {
    return <h1>stateCode is not defined</h1>;
  }
  return <DigitUI stateCode={stateCode} enabledModules={enabledModules} moduleReducers={moduleReducers} />;
}

export default App;
