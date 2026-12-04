const LANDING_ASSET_BASE =
  window?.globalConfigs?.getConfig("LANDING_ASSET_BASE") ||
  process.env.REACT_APP_LANDING_ASSET_BASE ||
  "";

const heroConfig = {
  bannerImage: `${LANDING_ASSET_BASE}Banner_img.v1.webp`,

  bannerAlt: "Leader", // Make this i18n-ready later if needed

  showSearchBar: true,
  showSuggestedRow: true,

  logoImage: `${LANDING_ASSET_BASE}djb_logo.v1.webp`, // DJB LOGO
};

export default heroConfig;
