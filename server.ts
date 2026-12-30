import type { BbPluginApi } from "@get-bb/plugin-sdk";

export default function plugin(bb: BbPluginApi) {
  bb.settings.define({
    warnBeforeQuit: {
      type: "boolean",
      label: "Warn before ⌘Q quits or ⌘W closes the window",
      description: "Require a second press within 3 seconds.",
      default: true,
    },
  });
}
