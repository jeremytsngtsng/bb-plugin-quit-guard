import type { BbPluginApi } from "@get-bb/plugin-sdk";

export default function plugin(bb: BbPluginApi) {
  bb.settings.define({
    warnBeforeQuit: {
      type: "boolean",
      label: "Warn before quitting with ⌘Q",
      description: "Require a second ⌘Q within 3 seconds to quit.",
      default: true,
    },
  });
}
