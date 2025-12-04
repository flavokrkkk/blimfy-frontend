import * as React from "react";

import type { TrackReferenceOrPlaceholder } from "@livekit/components-core";
import { useTrackMutedIndicator } from "@livekit/components-react";
import { mergeProps } from "@/shared/libs/utils/mergeProps";
import { getSourceIconTrack } from "../../libs/utils";

export interface TrackMutedIndicatorProps
  extends React.HTMLAttributes<HTMLDivElement> {
  trackRef: TrackReferenceOrPlaceholder;
  show?: "always" | "muted" | "unmuted";
}

export const TrackMutedIndicator: (
  props: TrackMutedIndicatorProps & React.RefAttributes<HTMLDivElement>
) => React.ReactNode = React.forwardRef<
  HTMLDivElement,
  TrackMutedIndicatorProps
>(function TrackMutedIndicator(
  { trackRef, show = "always", ...props }: TrackMutedIndicatorProps,
  ref
) {
  const { className, isMuted } = useTrackMutedIndicator(trackRef);

  const showIndicator =
    show === "always" ||
    (show === "muted" && isMuted) ||
    (show === "unmuted" && !isMuted);

  const htmlProps = React.useMemo(
    () =>
      mergeProps(props, {
        className,
      }),
    [className, props]
  );

  if (!showIndicator) {
    return null;
  }

  return (
    <div
      ref={ref}
      {...htmlProps}
      data-lk-muted={isMuted}
      className=" rounded-full h-7 px-1 flex items-center  bg-zinc-700"
    >
      {props.children ?? getSourceIconTrack(trackRef.source, !isMuted)}
    </div>
  );
});
