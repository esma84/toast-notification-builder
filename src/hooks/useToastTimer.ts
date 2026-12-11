import { useEffect, useRef } from "react";

/** Calls `onExpire` once `duration` ms have passed after mount. */
export function useToastTimer(duration: number, onExpire: () => void) {
  const callback = useRef(onExpire);

  useEffect(() => {
    callback.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    const id = setTimeout(() => callback.current(), duration);
    return () => clearTimeout(id);
  }, [duration]);
}
