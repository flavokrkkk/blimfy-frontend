import * as React from "react";
import { useWarnAboutMissingStyles } from "@/shared/hooks/useWarnAboutMissingStyles";
import type { MessageDecoder, MessageEncoder } from "@livekit/components-core";
import {
  MessageFormatter,
  useLayoutContext,
  usePinnedTracks,
} from "@livekit/components-react";
import { RoomEvent, Track } from "livekit-client";
import { ConnectionStateToast } from "./prefabs/connectionStateToast";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { mediaRoomSelectors } from "@/entities/mediaRoom/models/store/mediaRoomSlice";
import { useTracks } from "../hooks/useTracks";
import { VideoConferenceWidgets } from "./controls/videoConferenceWidgets";
import { VideoConferenceControls } from "./controls/videoConferenceControls";
import { VideoConferenceLayout } from "./controls/videoConferenceLayout";
import { useMicVolume } from "@/entities/mediaRoom/models/context/micVolumeContext";
import { cn } from "@/shared";

export interface VideoConferenceProps
  extends React.HTMLAttributes<HTMLDivElement> {
  chatMessageFormatter?: MessageFormatter;
  chatMessageEncoder?: MessageEncoder;
  chatMessageDecoder?: MessageDecoder;
  SettingsComponent?: React.ComponentType;
}

export const VideoConference: React.FC<VideoConferenceProps> = React.memo(
  ({
    chatMessageFormatter,
    chatMessageDecoder,
    chatMessageEncoder,
    SettingsComponent,
    ...props
  }: VideoConferenceProps) => {
    const selectRoomType = useAppSelector(mediaRoomSelectors.selectRoomType);
    const [isVisibleControl, setIsVisibleControl] = React.useState(false);
    const { widgetState } = useMicVolume();
    const tracks = useTracks(
      [
        { source: Track.Source.Camera, withPlaceholder: true },
        { source: Track.Source.ScreenShare, withPlaceholder: false },
      ],
      { updateOnlyOn: [RoomEvent.ActiveSpeakersChanged], onlySubscribed: false }
    );

    const layoutContext = useLayoutContext();

    const focusTrack = usePinnedTracks(layoutContext)?.[0];

    const handleIsVisibleControl = React.useCallback(() => {
      setIsVisibleControl(true);
    }, []);

    const handleIsNoneVisibleControl = React.useCallback(() => {
      setIsVisibleControl(false);
    }, []);

    useWarnAboutMissingStyles();
    return (
      <div className="lk-video-conference w-full" {...props}>
        <div
          className={cn(
            "lk-video-conference-inner relative bg-black",
            widgetState.showChat && "rounded-r-xl"
          )}
          onMouseEnter={handleIsVisibleControl}
          onMouseLeave={handleIsNoneVisibleControl}
        >
          <VideoConferenceLayout tracks={tracks} focusTrack={focusTrack} />
          <div
            className={`transition-opacity duration-300 ease-in-out ${
              isVisibleControl ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <VideoConferenceControls
              selectRoomType={selectRoomType}
              SettingsComponent={SettingsComponent}
            />
          </div>
        </div>
        <VideoConferenceWidgets
          widgetState={widgetState}
          chatMessageFormatter={chatMessageFormatter}
          chatMessageEncoder={chatMessageEncoder}
          chatMessageDecoder={chatMessageDecoder}
          SettingsComponent={SettingsComponent}
        />
        <ConnectionStateToast />
      </div>
    );
  }
);

VideoConference.displayName = "VideoConference";
