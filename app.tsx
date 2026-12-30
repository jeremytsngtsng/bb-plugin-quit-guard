import { useEffect } from "react";
import { definePluginApp, useSettings } from "@get-bb/plugin-sdk/app";
import { toast } from "sonner";

declare global {
  interface Window {
    bbDesktop?: { platform: string };
  }
}

const TOAST_ID = "quit-guard";
const ARM_MS = 3000;

function QuitGuard() {
  const { values, isLoading } = useSettings();
  // A single boolean, so a settings refetch does not disarm between presses.
  const enabled =
    !isLoading &&
    values?.warnBeforeQuit === true &&
    window.bbDesktop?.platform === "macos";

  useEffect(() => {
    if (!enabled) return;
    let armedUntil = 0;
    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if (event.key.toLowerCase() !== "q") return;
      if (!event.repeat && Date.now() < armedUntil) {
        // No preventDefault: the app menu receives this press and quits.
        armedUntil = 0;
        toast.dismiss(TOAST_ID);
        return;
      }
      event.preventDefault();
      // A held key repeats; it must neither count as the second press nor re-arm.
      if (event.repeat) return;
      armedUntil = Date.now() + ARM_MS;
      toast("Press ⌘Q again to quit", { id: TOAST_ID, duration: ARM_MS });
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      toast.dismiss(TOAST_ID);
    };
  }, [enabled]);

  return null;
}

export default definePluginApp((app) => {
  app.slots.experimental_appOverlay({ id: "quit-guard", component: QuitGuard });
});
