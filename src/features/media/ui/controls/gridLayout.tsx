import * as React from "react";
import {
  getTrackReferenceId,
  type TrackReferenceOrPlaceholder,
} from "@livekit/components-core";
import { Flipper } from "react-flip-toolkit";
import {
  useGridLayout,
  usePagination,
  useParticipants,
  UseParticipantsOptions,
  useSwipe,
} from "@livekit/components-react";
import { mergeProps } from "@/shared/libs/utils/mergeProps";
import { PaginationIndicator } from "./paginationIndicator";
import "../styles/gridlayout.css";
import { useGridDimensions } from "good-grid/react";
import { createGrid } from "good-grid";
import { PaginationControl } from "./paginationControl";
import { TrackLoop } from "./trackLoop";
import InviteCard from "../participant/inviteCard";

export interface GridLayoutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    Pick<UseParticipantsOptions, "updateOnlyOn"> {
  children: React.ReactNode;
  gridGap: number;
  aspectRatio: string;
  tracks: TrackReferenceOrPlaceholder[];
}

export function GridLayout({
  tracks,
  gridGap,
  aspectRatio,
  ...props
}: GridLayoutProps) {
  const gridEl = React.useRef<HTMLDivElement>(null);
  const participants = useParticipants();
  const isSingleParticipant = participants.length === 1;

  const displayTracks = isSingleParticipant
    ? [...tracks, { isInviteCard: true } as const]
    : tracks;

  const dimensions = useGridDimensions(gridEl as React.RefObject<HTMLElement>);

  const { width, height, getPosition } = createGrid({
    dimensions,
    count: displayTracks.length,
    aspectRatio,
    gap: gridGap,
  });

  const id = crypto.randomUUID();

  const elementProps = React.useMemo(
    () =>
      mergeProps(props, {
        className: `lk-grid-layout ${
          isSingleParticipant ? "single-participant" : ""
        }`,
      }),
    [props, isSingleParticipant]
  );

  const { layout } = useGridLayout(
    gridEl as unknown as React.RefObject<HTMLDivElement>,
    tracks.length
  );
  const pagination = usePagination(layout.maxTiles, tracks);

  useSwipe(gridEl as unknown as React.RefObject<HTMLDivElement>, {
    onLeftSwipe: pagination.nextPage,
    onRightSwipe: pagination.prevPage,
  });

  return (
    <div
      ref={gridEl}
      data-lk-pagination={displayTracks.length > 6}
      {...elementProps}
    >
      <Flipper
        flipKey={id + displayTracks.length}
        spring={{
          stiffness: 150,
          damping: 25,
          overshootClamping: true,
        }}
        staggerConfig={{
          default: {
            speed: 1,
          },
        }}
      >
        <div
          className="absolute inset-[--gap] h-[--height] w-[--width] isolate justify-around flex flex-wrap"
          style={
            {
              "--gap": `-${gridGap}px`,
              height: `calc(100% + ${gridGap}px + ${gridGap}px)`,
              width: `calc(100% + ${gridGap}px + ${gridGap}px)`,
              boxSizing: "content-box",
            } as Record<string, string>
          }
        >
          {displayTracks.map((trackReference, index: number) => {
            const { top, left } = getPosition(index);
            if ("isInviteCard" in trackReference) {
              return (
                <InviteCard
                  key="invite-card"
                  style={{
                    width: `${Math.floor(width)}px`,
                    height: `${Math.floor(height)}px`,
                    top: (top + 13) as unknown as string,
                    left: (left + 13) as unknown as string,
                    position: "absolute",
                  }}
                />
              );
            }

            return (
              <TrackLoop
                key={getTrackReferenceId(trackReference)}
                top={top}
                left={left}
                width={width}
                height={height}
                trackReference={trackReference}
              />
            );
          })}
        </div>
      </Flipper>
      {tracks.length > 6 && (
        <>
          <PaginationIndicator
            totalPageCount={Math.ceil(tracks.length / 6)}
            currentPage={1}
          />
          <PaginationControl
            {...pagination}
            pagesContainer={gridEl as React.RefObject<HTMLElement>}
          />
        </>
      )}
    </div>
  );
}
