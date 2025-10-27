import { useEffect } from "react";

export function useKey({ event, callback }) {
  useEffect(
    function () {
      document.addEventListener(event, callback);

      return () => document.removeEventListener(event, callback);
    },
    [event, callback]
  );
  return;
}
