import { mediaRoomToolSliceSelectors } from "@/entities/mediaRoom/models/store/mediaRoomToolSlice";
import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";

export const useAudioVolume = () => {
  const audioVolume = useAppSelector(mediaRoomToolSliceSelectors.audioVolume);
  const audioMuted = useAppSelector(mediaRoomToolSliceSelectors.audioMuted);
  const { setAudioVolume, setAudioMuted } = useActions();

  const updateAudioVolume = (value: number) => {
    const clampedValue = Math.max(0, Math.min(100, value));
    setAudioVolume(clampedValue);
  };

  const muteAudio = (muted: boolean) => {
    setAudioMuted(muted);
  };

  return { audioVolume, updateAudioVolume, audioMuted, muteAudio };
};
