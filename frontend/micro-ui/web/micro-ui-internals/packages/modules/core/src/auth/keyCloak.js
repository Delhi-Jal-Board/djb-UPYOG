import Keycloak from "keycloak-js";

let _kc;

const NO_KEYCLOAK_PATHS = ["/digit-ui/home", "/digit-ui/citizen/register"];

const requiresNoKeycloak = (path) => {
  return NO_KEYCLOAK_PATHS.some((p) => {
    return path === p || path.startsWith(p + "/");
  });
};

export const initKeycloak = async () => {
  if (_kc) return _kc;

  const path = window.location.pathname;
  const hasLoginRequiredError = window.location.hash.includes("error=login_required");

  // Skip Keycloak entirely ONLY for landing pages (/digit-ui/home/*)
  if (requiresNoKeycloak(path)) {
    return null;
  }

  if (
    !hasLoginRequiredError &&
    !path.includes("/digit-ui/citizen/home") &&
    !path.includes("/digit-ui/employee/user/login") &&
    (path.includes("/digit-ui/employee") || path.includes("/digit-ui/citizen"))
  ) {
    sessionStorage.setItem("post_keycloak_redirect", window.location.pathname + window.location.search);
  }

  // Get Portal URL dynamically from global config
  const portalUrl = globalConfigs.getConfig("PORTAL_URL");

  _kc = new Keycloak({
    url: `${portalUrl}/keycloak`,
    realm: "DL",
    clientId: "upyog",
    // redirectUri: window.location.origin,
  });

  const isLoginPage = path.includes("/digit-ui/employee/user/login");

  try {
    await _kc.init({
      onLoad: isLoginPage ? "login-required" : "check-sso",
      pkceMethod: "S256",
      checkLoginIframe: false,
      redirectUri: window.location.origin + "/digit-ui/citizen/home",
    });
  } catch (err) {
    console.error("Keycloak init failed", err);
  } finally {
    if (window.location.hash.includes("error=login_required")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  return _kc;
};

export const getKeycloak = () => _kc;
