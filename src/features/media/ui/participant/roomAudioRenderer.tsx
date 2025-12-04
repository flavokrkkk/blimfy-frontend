import { getTrackReferenceId } from "@livekit/components-core";
import { Track } from "livekit-client";
import { useTracks } from "../../hooks/useTracks";
import { AudioTrack } from "./audioTrack";
import { TrackTrackReferenceOrPlaceholderWithId } from "../../libs/types";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { mediaRoomToolSliceSelectors } from "@/entities/mediaRoom/models/store/mediaRoomToolSlice";

export interface RoomAudioRendererProps {
  volume?: number;
  audioMuted?: boolean;
  focusDeviceId?: string;
}

export function RoomAudioRenderer({
  volume,
  audioMuted,
  focusDeviceId,
}: RoomAudioRendererProps) {
  const volumeTracks = useAppSelector(
    mediaRoomToolSliceSelectors.participantVolume
  );
  const tracks = useTracks(
    [
      Track.Source.Microphone,
      Track.Source.ScreenShareAudio,
      Track.Source.Unknown,
    ],
    {
      updateOnlyOn: [],
      onlySubscribed: true,
    }
  ).filter(
    (ref) =>
      !ref.participant.isLocal && ref.publication.kind === Track.Kind.Audio
  );
  return (
    <div className="hidden">
      {tracks.map((trackRef) => {
        return (
          <AudioTrack
            key={getTrackReferenceId(trackRef)}
            trackRef={trackRef}
            volume={
              audioMuted
                ? 0
                : volumeTracks.hasOwnProperty(
                    (trackRef as TrackTrackReferenceOrPlaceholderWithId).id
                  ) &&
                  volumeTracks[
                    (trackRef as TrackTrackReferenceOrPlaceholderWithId).id
                  ] !== undefined
                ? volumeTracks[
                    (trackRef as TrackTrackReferenceOrPlaceholderWithId).id
                  ] / 100
                : volume
            }
            muted={
              trackRef.source === Track.Source.ScreenShareAudio &&
              (trackRef as TrackTrackReferenceOrPlaceholderWithId).id !==
                focusDeviceId
            }
          />
        );
      })}
    </div>
  );
}
