import * as React from "react";
import type { TrackReferenceOrPlaceholder } from "@livekit/components-core";
import type { ParticipantClickEvent } from "@livekit/components-core";
import { mergeProps } from "@/shared/libs/utils/mergeProps";
import { FocusLayoutContainerProps } from "@livekit/components-react";
import { ParticipantTile } from "./participantTile";
import "../styles/focuslayout.css";
import { useGridDimensions } from "good-grid/react";
import { createGrid } from "good-grid";
import { Flipper } from "react-flip-toolkit";
import { CarouselLayout } from "./carouselLayout";
import { TrackTrackReferenceOrPlaceholderWithId } from "../../libs/types";

export function FocusLayoutContainer(props: FocusLayoutContainerProps) {
  const elementProps = mergeProps(props, { className: "lk-focus-layout" });

  return <div {...elementProps}>{props.children}</div>;
}

export interface FocusLayoutProps extends React.HTMLAttributes<HTMLElement> {
  carouselTracks: TrackReferenceOrPlaceholder[];
  trackRef?: TrackReferenceOrPlaceholder;
  aspectRatio: string;
  onParticipantClick?: (evt: ParticipantClickEvent) => void;
}

export function FocusLayout({
  trackRef,
  carouselTracks,
  aspectRatio,
  ...htmlProps
}: FocusLayoutProps) {
  const gridEl = React.useRef<HTMLDivElement>(null);
  const dimensions = useGridDimensions(gridEl as React.RefObject<HTMLElement>);

  const { width, height } = createGrid({
    dimensions,
    count: 1,
    aspectRatio,
    gap: 0,
  });
  const id = crypto.randomUUID();

  return (
    <div ref={gridEl} className="relative my-2.5">
      <Flipper
        flipKey={id}
        spring={{ stiffness: 150, damping: 25, overshootClamping: true }}
      >
        <div
          className="absolute flex-col inset-0 flex justify-center items-center"
          style={{ boxSizing: "content-box" }}
        >
          <ParticipantTile
            trackRef={trackRef}
            {...htmlProps}
            style={{
              width: `${Math.floor(width)}px`,
              height: `${Math.floor(height)}px`,
              position: "relative",
            }}
          />
          <div className="h-[120px]  w-full flex short-lg:hidden mt-2 flex-col justify-center items-center">
            <CarouselLayout tracks={carouselTracks}>
              <ParticipantTile
                focusTrackPaticipantId={
                  (trackRef as TrackTrackReferenceOrPlaceholderWithId).id
                }
                className="h-[80px] sm:h-[90px] md:min-h-[120px] max-w-[210px] w-full"
              />
            </CarouselLayout>
          </div>
        </div>
      </Flipper>
    </div>
  );
}
