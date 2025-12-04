import { useEffect, useRef } from "react";
import { useLocalParticipant } from "@livekit/components-react";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { mediaRoomToolSliceSelectors } from "@/entities/mediaRoom/models/store/mediaRoomToolSlice";
import { LocalAudioTrack } from "livekit-client";
import { useActions } from "@/shared/hooks/useActions";

export const useMicrophoneVolume = () => {
  const micVolume = useAppSelector(mediaRoomToolSliceSelectors.micVolume);
  const audioMuted = useAppSelector(mediaRoomToolSliceSelectors.audioMuted);
  const localParticipant = useLocalParticipant();
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const originalTrackRef = useRef<MediaStreamTrack | null>(null);
  const isCleaningUp = useRef(false);

  const { setMicVolume } = useActions();
  const LOW_VOLUME_THRESHOLD = 10;
  const FFT_SIZE = 256;
  const SMOOTHING_CONSTANT = 0.2;
  const ANALYSIS_INTERVAL_MS = 50;

  useEffect(() => {
    if (gainNodeRef.current && !isCleaningUp.current && !audioMuted) {
      gainNodeRef.current.gain.value = micVolume / 100;
    }
  }, [micVolume, audioMuted]);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    const setupMicVolume = async () => {
      try {
        if (
          audioMuted ||
          !localParticipant.microphoneTrack ||
          isCleaningUp.current
        ) {
          localParticipant.localParticipant.setIsSpeaking(false);
          return;
        }

        const track = localParticipant.microphoneTrack.track;
        if (!(track instanceof LocalAudioTrack)) return;

        if (!track.mediaStreamTrack.enabled) {
          localParticipant.localParticipant.setIsSpeaking(false);
          return;
        }

        const stream = track.mediaStream;
        if (!stream) return;

        originalTrackRef.current = track.mediaStreamTrack;

        audioContextRef.current = new AudioContext();
        gainNodeRef.current = audioContextRef.current.createGain();
        sourceRef.current =
          audioContextRef.current.createMediaStreamSource(stream);

        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = FFT_SIZE;
        analyserRef.current.smoothingTimeConstant = SMOOTHING_CONSTANT;

        sourceRef.current.connect(analyserRef.current);
        analyserRef.current.connect(gainNodeRef.current);

        const destination =
          audioContextRef.current.createMediaStreamDestination();
        gainNodeRef.current.connect(destination);
        const outputTrack = destination.stream.getAudioTracks()[0];

        await track.replaceTrack(outputTrack);

        if (gainNodeRef.current && !isCleaningUp.current) {
          gainNodeRef.current.gain.value = micVolume / 100;
        }

        const detectSpeaking = () => {
          if (
            !analyserRef.current ||
            audioMuted ||
            !track.mediaStreamTrack.enabled
          ) {
            localParticipant.localParticipant.setIsSpeaking(false);
            return;
          }

          const dataArray = new Uint8Array(
            analyserRef.current.frequencyBinCount
          );
          analyserRef.current.getByteFrequencyData(dataArray);

          const average =
            dataArray.reduce((sum, value) => sum + value, 0) / dataArray.length;

          localParticipant.localParticipant.setIsSpeaking(
            average > LOW_VOLUME_THRESHOLD
          );
        };

        intervalId = setInterval(detectSpeaking, ANALYSIS_INTERVAL_MS);
      } catch (error) {
        console.error("Ошибка настройки громкости микрофона:", error);
        localParticipant.localParticipant.setIsSpeaking(false);
      }
    };

    if (localParticipant.localParticipant && localParticipant.microphoneTrack) {
      setupMicVolume();
    } else {
      localParticipant.localParticipant.setIsSpeaking(false);
    }

    return () => {
      isCleaningUp.current = true;
      const cleanup = async () => {
        try {
          if (
            localParticipant.microphoneTrack?.track instanceof
              LocalAudioTrack &&
            originalTrackRef.current
          ) {
            await localParticipant.microphoneTrack.track.replaceTrack(
              originalTrackRef.current
            );
          }
        } catch (error) {
          console.error("Ошибка восстановления исходного трека:", error);
        }

        if (sourceRef.current) {
          sourceRef.current.disconnect();
          sourceRef.current = null;
        }
        if (analyserRef.current) {
          analyserRef.current.disconnect();
          analyserRef.current = null;
        }
        if (audioContextRef.current) {
          audioContextRef.current.close();
          audioContextRef.current = null;
        }
        gainNodeRef.current = null;
        originalTrackRef.current = null;
        isCleaningUp.current = false;

        clearInterval(intervalId);
        localParticipant.localParticipant.setIsSpeaking(false);
      };

      cleanup();
    };
  }, [
    localParticipant.localParticipant,
    localParticipant.microphoneTrack,
    audioMuted,
  ]);

  const updateMicVolume = (value: number) => {
    const clampedValue = Math.max(0, Math.min(100, value));
    setMicVolume(clampedValue);
  };

  return { micVolume, updateMicVolume };
};
