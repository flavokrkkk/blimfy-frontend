import {
  usePersistentUserChoices,
  useTrackToggle,
} from "@livekit/components-react";
import { Track } from "livekit-client";
import { useCallback } from "react";

export const useVolumeActions = () => {
  const { saveAudioInputEnabled } = usePersistentUserChoices({
    preventSave: false,
  });

  const microphoneOnChange = useCallback(
    (enabled: boolean, isUserInitiated: boolean) =>
      isUserInitiated ? saveAudioInputEnabled(enabled) : null,
    [saveAudioInputEnabled]
  );

  const { buttonProps, enabled } = useTrackToggle({
    source: Track.Source.Microphone,
    onChange: microphoneOnChange,
  });

  return {
    onMicroChange: buttonProps.onClick,
    enabled,
    ...buttonProps,
  };
};
