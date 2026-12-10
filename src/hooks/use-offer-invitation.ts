import { useEffect, useRef, useState } from "react";

// One invitation per page visit, shared by the timer and exit-intent paths.
export function useOfferInvitation() {
  const [open, setOpen] = useState(false);
  const shown = useRef(false);
  useEffect(() => {
    const show = () => {
      if (shown.current) return;
      shown.current = true;
      setOpen(true);
    };
    const timer = window.setTimeout(show, 8000);
    const onExit = (event: MouseEvent) => {
      if (
        event.clientY <= 0 &&
        event.relatedTarget === null &&
        window.matchMedia("(pointer: fine)").matches
      )
        show();
    };
    document.addEventListener("mouseout", onExit);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseout", onExit);
    };
  }, []);
  const dismiss = () => {
    shown.current = true;
    setOpen(false);
  };
  return { open, dismiss };
}
