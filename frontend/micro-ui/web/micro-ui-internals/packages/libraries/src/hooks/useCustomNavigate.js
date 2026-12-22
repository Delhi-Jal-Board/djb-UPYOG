import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Wrapper around React Router v6 useNavigate that supports both v6
 * NavigateOptions ({ replace, state, ... }) and legacy v5 state objects
 * passed directly as the second argument.
 */
const useCustomNavigate = () => {
  const navigate = useNavigate();

  return useCallback(
    (to, optionsOrState) => {
      if (typeof to === "number" || optionsOrState === undefined) {
        return navigate(to);
      }

      if (
        optionsOrState &&
        typeof optionsOrState === "object" &&
        ("replace" in optionsOrState ||
          "state" in optionsOrState ||
          "relative" in optionsOrState ||
          "preventScrollReset" in optionsOrState)
      ) {
        return navigate(to, optionsOrState);
      }

      return navigate(to, { state: optionsOrState });
    },
    [navigate]
  );
};

export default useCustomNavigate;
