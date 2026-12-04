const LANDING_ASSET_BASE =
  window?.globalConfigs?.getConfig("LANDING_ASSET_BASE") ||
  process.env.REACT_APP_LANDING_ASSET_BASE ||
  "";

export const newsData = [
  {
    title: "Empowering Local Governance Through Technology",
    date: "Wednesday, April 9, 2025",
    image: `${LANDING_ASSET_BASE}Budget.v1.webp`,
    description:
      "Technological advancements have continuously paved the way for transformative shifts...",
  },
  {
    title: "Property tax rebate extended",
    date: "April 8, 2025",
    image: `${LANDING_ASSET_BASE}Expend.v1.webp`,
    description:
    "Citizens can avail benefits till 31 March."
  },
  {
    title: "Revolution for Local Government",
    date: "January 1, 2024",
    image: `${LANDING_ASSET_BASE}Hrms.v1.webp`,
    description:
    ""
  },
  {
    title: "New online birth certificate system",
    date: "January 1, 2024",
    image: `${LANDING_ASSET_BASE}Revenue-accounting-automation.v1.webp`,
    description:"24x7 digital issuance without office visits."
  },
  {
    title: "DJB announces new sanitation project",
    date: "January 1, 2024",
    image: "https://pbs.twimg.com/media/F9lGMRiWcAAnL4R.jpg",
  },
  {
    title: "DJB FUTURE Update",
    date: "January 1, 2026",
    image: `${LANDING_ASSET_BASE}download_djb_home.v1.jpg`
  }
];
