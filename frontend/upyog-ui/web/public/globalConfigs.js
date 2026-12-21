// var globalConfigs = (function () {
//     var stateTenantId = 'dl'
//     var gmaps_api_key = 'AIzaSyAQOd09-vjmk1sXFb_ZQYDz2nlfhXq7Wf8'
//     var finEnv = 'upyog'
//     var centralInstanceEnabled = false;
//     var footerBWLogoURL = 'https://s3.ap-south-1.amazonaws.com/egov-uat-assets/digit-footer-bw.png'
//     var footerLogoURL = 'https://s3.ap-south-1.amazonaws.com/egov-uat-assets/digit-footer.png'
//     var digitHomeURL = 'https://www.digit.org/'
//     var assetS3Bucket = 'pg-egov-assets';
//     var portalUrl = "https://dev-djberp.nitcon.in";

//     var getConfig = function (key) {
//         if (key === 'STATE_LEVEL_TENANT_ID') {
//             return stateTenantId;
//         }
//         else if (key === 'GMAPS_API_KEY') {
//             return gmaps_api_key;
//         }
//         else if (key === 'FIN_ENV') {
//             return finEnv;
//         } else if (key === 'ENABLE_SINGLEINSTANCE') {
//             return centralInstanceEnabled;
//         } else if (key === 'DIGIT_FOOTER_BW') {
//             return footerBWLogoURL;
//         } else if (key === 'DIGIT_FOOTER') {
//             return footerLogoURL;
//         } else if (key === 'DIGIT_HOME_URL') {
//             return digitHomeURL;
//         } else if (key === 'S3BUCKET') {
//             return assetS3Bucket;
//         } else if (key === "JWT_TOKEN") {
//             return "ZWdvdi11c2VyLWNsaWVudDo=";
//         }else if (key === "PORTAL_URL") {
//             return portalUrl;
//         }
//     };

//     return {
//         getConfig
//     };
// }());

var globalConfigs = (function () {
  var stateTenantId = "dl";
  var gmaps_api_key = "AIzaSyAQOd09-vjmk1sXFb_ZQYDz2nlfhXq7Wf8";
  var finEnv = "dev-djberp";
  // Base URL of DJB/UPYOG portal
  var portalUrl = "https://dev-djberp.nitcon.in";
  var contextPath = "digit-ui";
  var centralInstanceEnabled = false;
  var footerBWLogoURL = "https://s3.ap-south-1.amazonaws.com/egov-uat-assets/digit-footer-bw.png";
  var footerLogoURL = "https://s3.ap-south-1.amazonaws.com/egov-uat-assets/digit-footer.png";
  var digitHomeURL = "https://www.digit.org/";
  var assetS3Bucket = "pg-egov-assets";
  var mdmsContext = "mdms-v2";

  var getConfig = function (key) {
    if (key === "STATE_LEVEL_TENANT_ID") {
      return stateTenantId;
    } else if (key === "GMAPS_API_KEY") {
      return gmaps_api_key;
    } else if (key === "FIN_ENV") {
      return finEnv;
    } else if (key === "PORTAL_URL") {
      return portalUrl;
    } else if (key === "ENABLE_SINGLEINSTANCE") {
      return centralInstanceEnabled;
    } else if (key === "DIGIT_FOOTER_BW") {
      return footerBWLogoURL;
    } else if (key === "DIGIT_FOOTER") {
      return footerLogoURL;
    } else if (key === "DIGIT_HOME_URL") {
      return digitHomeURL;
    } else if (key === "S3BUCKET") {
      return assetS3Bucket;
    } else if (key === "JWT_TOKEN") {
      return "ZWdvdi11c2VyLWNsaWVudDo=";
    } else if (key === "MDMS_CONTEXT_PATH") {
      return mdmsContext;
    } else if (key === "CONTEXT_PATH") {
      return contextPath;
    }
  };

  return {
    getConfig,
  };
})();
