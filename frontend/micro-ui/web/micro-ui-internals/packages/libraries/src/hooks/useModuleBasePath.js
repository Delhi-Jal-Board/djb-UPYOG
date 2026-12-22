import { useMatch } from "react-router-dom";

/**
 * Returns the base path for the current citizen/employee module route.
 * Keeps the path/url fields used by older Digit modules while the app uses
 * React Router v6.
 */
const useModuleBasePath = () => {
  const moduleMatch = useMatch("/:application/:userType/:module/*");
  const appMatch = useMatch("/:application/:userType/*");
  const match = moduleMatch || appMatch;

  if (!match) {
    return { path: "", url: "", params: {}, isExact: false };
  }

  return {
    path: match.pathnameBase,
    url: match.pathnameBase,
    params: match.params,
    isExact: match.pathname === match.pathnameBase,
  };
};

export default useModuleBasePath;
