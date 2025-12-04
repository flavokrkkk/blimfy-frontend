import { log } from "@livekit/components-core";
import { useEffect } from "react";

export function warnAboutMissingStyles(el?: HTMLElement) {
  if (
    typeof window !== "undefined" &&
    typeof process !== "undefined" &&
    process?.env?.NODE_ENV === "development"
  ) {
    const target = el ?? document.querySelector(".lk-room-container");
    if (
      target &&
      !getComputedStyle(target).getPropertyValue("--lk-has-imported-styles")
    ) {
      log.warn(
        "It looks like you're not using the `@livekit/components-styles package`. To render the UI with the default styling, please import it in your layout or page."
      );
    }
  }
}

export function useWarnAboutMissingStyles() {
  useEffect(() => {
    warnAboutMissingStyles();
  }, []);
}
