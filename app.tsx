import { useEffect } from "react";
import { definePluginApp, useSettings } from "@get-bb/plugin-sdk/app";
import { toast } from "sonner";

declare global {
  interface Window {
    bbDesktop?: {
      platform: string;
      onCloseWindowRequest?: (listener: () => boolean) => () => void;
    };
  }
}

const ARM_MS = 3000;

function createGuard(id: string, message: string) {
  let armedUntil = 0;
  return {
    /** True on the second press; otherwise arms and shows the message. */
    confirm() {
      if (Date.now() < armedUntil) {
        this.reset();
        return true;
      }
      armedUntil = Date.now() + ARM_MS;
      toast(message, { id, duration: ARM_MS });
      return false;
    },
    reset() {
      armedUntil = 0;
      toast.dismiss(id);
    },
  };
}

function QuitGuard() {
  const { values, isLoading } = useSettings();
  // A single boolean, so a settings refetch does not disarm between presses.
  const enabled =
    !isLoading &&
    values?.warnBeforeQuit === true &&
    window.bbDesktop?.platform === "macos";

  useEffect(() => {
    if (!enabled) return;
    const quit = createGuard("quit-guard", "Press ⌘Q again to quit");
    const close = createGuard("quit-guard-close", "Press ⌘W again to close the window");

    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const key = event.key.toLowerCase();
      if (key !== "q" && key !== "w") return;
      // A held key repeats; it must neither count as the second press nor re-arm.
      if (event.repeat) event.preventDefault();
      // Without preventDefault, the app menu receives the press and quits.
      else if (key === "q" && !quit.confirm()) event.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown, true);
    // ⌘W is not caught above: bb first uses it to close a panel tab, and sends
    // this request only when no tab took the key. True keeps the window open.
    const stopCloseGuard = window.bbDesktop?.onCloseWindowRequest?.(() => !close.confirm());

    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      stopCloseGuard?.();
      quit.reset();
      close.reset();
    };
  }, [enabled]);

  return null;
}

export default definePluginApp((app) => {
  app.slots.experimental_appOverlay({ id: "quit-guard", component: QuitGuard });
});
