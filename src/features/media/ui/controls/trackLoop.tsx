import type { TrackReferenceOrPlaceholder } from "@livekit/components-core";

import { TrackRefContext } from "@livekit/components-react";
import { ParticipantTile } from "../participant/participantTile";

export interface TrackLoopProps {
  trackReference: TrackReferenceOrPlaceholder;
  width: number;
  height: number;
  top: number;
  left: number;
}

export function TrackLoop({
  trackReference,
  height,
  width,
  left,
  top,
}: TrackLoopProps) {
  return (
    <TrackRefContext.Provider value={trackReference}>
      <div className="grow shrink">
        <ParticipantTile
          style={{
            width: `${Math.floor(width)}px`,
            height: `${Math.floor(height)}px`,
            top: (top + 13) as unknown as string,
            left: (left + 13) as unknown as string,
            transition: "transform 0.5s cubic-bezier(0.33, 1, 0.68, 1)",
            willChange: "transform",
            position: "absolute",
          }}
        />
      </div>
    </TrackRefContext.Provider>
  );
}
