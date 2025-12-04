import { WidgetState } from "@livekit/components-react";
import React, { createContext, PropsWithChildren, useContext } from "react";

interface MicVolumeContextType {
  micVolume: number;
  updateMicVolume: (value: number) => void;
  audioVolume: number;
  audioMuted: boolean;
  widgetState: WidgetState;
  muteAudio: (muted: boolean) => void;
  updateAudioVolume: (value: number) => void;
}

const MicVolumeContext = createContext<MicVolumeContextType | undefined>(
  undefined
);

export const MicVolumeProvider: React.FC<
  PropsWithChildren<MicVolumeContextType>
> = ({
  children,
  audioMuted,
  muteAudio,
  micVolume,
  widgetState,
  updateMicVolume,
  audioVolume,
  updateAudioVolume,
}) => {
  return (
    <MicVolumeContext.Provider
      value={{
        widgetState,
        micVolume,
        updateMicVolume,
        audioVolume,
        updateAudioVolume,
        audioMuted,
        muteAudio,
      }}
    >
      {children}
    </MicVolumeContext.Provider>
  );
};

export const useMicVolume = () => {
  const context = useContext(MicVolumeContext);
  if (!context) {
    throw new Error("useMicVolume must be used within a MicVolumeProvider");
  }
  return context;
};
