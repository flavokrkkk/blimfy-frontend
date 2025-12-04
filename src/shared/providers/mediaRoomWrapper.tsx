import {
  LayoutContextProvider,
  TrackReference,
  useCreateLayoutContext,
  usePinnedTracks,
  WidgetState,
} from "@livekit/components-react";
import React, { FC, PropsWithChildren } from "react";
import { RoomAudioRenderer } from "@/features/media/ui/participant/roomAudioRenderer";
import { useMicrophoneVolume } from "@/features/media/hooks/useMicrophoneVolume";
import { MicVolumeProvider } from "@/entities/mediaRoom/models/context/micVolumeContext";
import { useAudioVolume } from "@/features/media/hooks/useAudioVolume";

const MediaRoomWrapper: FC<PropsWithChildren> = ({ children }) => {
  const [widgetState, setWidgetState] = React.useState<WidgetState>({
    showChat: false,
    unreadMessages: 0,
    showSettings: false,
  });
  const layoutContext = useCreateLayoutContext();
  const { micVolume, updateMicVolume } = useMicrophoneVolume();
  const { audioVolume, updateAudioVolume, audioMuted, muteAudio } =
    useAudioVolume();

  const handleWidgetUpdate = React.useCallback((state: WidgetState) => {
    setWidgetState(state);
  }, []);

  const focusTrack = usePinnedTracks(layoutContext)?.[0];

  const focusDeviceId = (focusTrack as TrackReference & { id?: string })?.id;

  return (
    <LayoutContextProvider
      value={layoutContext}
      onWidgetChange={handleWidgetUpdate}
    >
      <MicVolumeProvider
        widgetState={widgetState}
        micVolume={micVolume}
        audioMuted={audioMuted}
        audioVolume={audioVolume}
        muteAudio={muteAudio}
        updateMicVolume={updateMicVolume}
        updateAudioVolume={updateAudioVolume}
      >
        {children}
        <RoomAudioRenderer
          volume={audioVolume / 100}
          audioMuted={audioMuted}
          focusDeviceId={focusDeviceId}
        />
      </MicVolumeProvider>
    </LayoutContextProvider>
  );
};

export default MediaRoomWrapper;
