import { EAcceptRatio } from "@/shared/libs/utils/acceptRatio";
import { GridLayout } from "./gridLayout";
import { ParticipantTile } from "../participant/participantTile";
import { FocusLayout, FocusLayoutContainer } from "../participant/focusLayout";
import { Track } from "livekit-client";
import { TrackReferenceOrPlaceholder } from "@livekit/components-react";

export const VideoConferenceLayout: React.FC<{
  tracks: TrackReferenceOrPlaceholder[];
  focusTrack: TrackReferenceOrPlaceholder;
}> = ({ tracks, focusTrack }) => {
  return !focusTrack ? (
    <div className="lk-grid-layout-wrapper">
      <GridLayout
        tracks={tracks}
        gridGap={12}
        aspectRatio={EAcceptRatio.RATIO_16_9}
      >
        <ParticipantTile />
      </GridLayout>
    </div>
  ) : (
    <div className="lk-focus-layout-wrapper">
      <FocusLayoutContainer>
        {focusTrack && (
          <FocusLayout
            carouselTracks={tracks}
            trackRef={focusTrack}
            aspectRatio={
              focusTrack.source === Track.Source.ScreenShare
                ? EAcceptRatio.RATIO_21_9
                : EAcceptRatio.RATIO_16_9
            }
          />
        )}
      </FocusLayoutContainer>
    </div>
  );
};
