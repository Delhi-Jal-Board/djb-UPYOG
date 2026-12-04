import React from "react";
const LANDING_ASSET_BASE =
  window?.globalConfigs?.getConfig("LANDING_ASSET_BASE") ||
  process.env.REACT_APP_LANDING_ASSET_BASE ||
  "";

const footerConfig = {
  logos: [
    "https://objectstorage.ap-mumbai-1.oraclecloud.com/n/bmycsh2g2wu7/b/DJB-EDP-LZ-UPYOG-DEV-ASSET-BUCKET-BOM/o/DJB_integrated_logo_without_bg_dark.png",
    `${LANDING_ASSET_BASE}jjm.v1.png`,
    `${LANDING_ASSET_BASE}emblem.v1.webp`,
  ],
  logoAlts: [
    "",
    "Har Ghar Jal - Jal Jeevan Mission",
    "Government of India",
  ],

  contact: {
    title: "Get In Touch",
    lines: ["Delhi Jal Board (HQ)", "Varunalaya Ph-1 & 2", "Jhandewalan, Karol Bagh", "New Delhi-110005"],
    buttonText: "Contact Us",
  },

  government: {
    title: "About the Government",
    items: [
      {
        label: "Government of India",
        link: "https://www.india.gov.in/",
      },
      {
        label: "Government of Delhi",
        link: "https://delhi.gov.in/",
      },
      // {
      //   label: "Government of National Capital Territory of Delhi",
      //   link: "",
      // },
    ],
  },

  information: {
    title: "Information",
    items: ["Website Policies", "Copyright Policy", "Privacy Policy", "Hyperlink Policy", "Terms and Conditions", "Help"],
  },

  feedback: {
    title: "Feedback / Suggestions",
    buttonText: "💬 Feedback",
    // installTitle: "Install App",
    // appImages: ["/assets/googleplay.png", "/assets/appstore.png"],
  },

  bottom: {
    copyright: "© Copyright 2026, All Rights Reserved by Delhi Jal Board.",
    designedBy: (
      <span>
        Powered by{" "}
        <a href="https://nitcon.org/" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline" }}>
          NITCON Limited
        </a>
        .
      </span>
    ),
  },
};

export default footerConfig;
