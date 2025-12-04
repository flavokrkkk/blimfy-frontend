import { Track } from "livekit-client";
import * as React from "react";
import { supportsScreenSharing } from "@livekit/components-core";
import {
  useLocalParticipantPermissions,
  useMaybeLayoutContext,
  usePersistentUserChoices,
} from "@livekit/components-react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { mergeProps } from "@/shared/libs/utils/mergeProps";
import { TrackToggle } from "./controls/trackToggle";
import { DisconnectButton } from "./controls/disconnectButton";
import { LogOut, MessageCircleMore, Settings } from "lucide-react";
import { MediaDeviceMenu } from "./prefabs/mediaDeviceMenu";
import { cn } from "@/shared";
import { ChatToggle } from "./controls/chatToggle";
import { playSound } from "@/shared/helpers/playSound";
import { useMicVolume } from "@/entities/mediaRoom/models/context/micVolumeContext";
import TooltipAction from "@/shared/ui/tooltipAction";
import { SettingToggle } from "./setting/settingToggle";

export type ControlBarControls = {
  microphone?: boolean;
  camera?: boolean;
  chat?: boolean;
  screenShare?: boolean;
  leave?: boolean;
  settings?: boolean;
};

export interface ControlBarProps extends React.HTMLAttributes<HTMLDivElement> {
  onDeviceError?: (error: { source: Track.Source; error: Error }) => void;
  variation?: "minimal" | "verbose" | "textOnly";
  controls?: ControlBarControls;
  saveUserChoices?: boolean;
  selectRoomType: "" | "conversation" | "channel";
}

export function ControlBar({
  variation,
  controls,
  selectRoomType,
  saveUserChoices = true,
  onDeviceError,
  ...props
}: ControlBarProps) {
  const [isChatOpen, setIsChatOpen] = React.useState(false);
  const layoutContext = useMaybeLayoutContext();
  const { audioMuted, muteAudio } = useMicVolume();

  React.useEffect(() => {
    if (layoutContext?.widget.state?.showChat !== undefined) {
      setIsChatOpen(layoutContext?.widget.state?.showChat);
    }
  }, [layoutContext?.widget.state?.showChat]);
  const isTooLittleSpace = useMediaQuery(
    `(max-width: ${isChatOpen ? 1000 : 760}px)`
  );

  const defaultVariation = isTooLittleSpace ? "minimal" : "verbose";
  variation ??= defaultVariation;

  const visibleControls = { leave: true, ...controls };

  const localPermissions = useLocalParticipantPermissions();

  if (!localPermissions) {
    visibleControls.camera = false;
    visibleControls.chat = false;
    visibleControls.microphone = false;
    visibleControls.screenShare = false;
  } else {
    visibleControls.camera ??= localPermissions.canPublish;
    visibleControls.microphone ??= localPermissions.canPublish;
    visibleControls.screenShare ??= localPermissions.canPublish;
    visibleControls.chat ??= localPermissions.canPublishData && controls?.chat;
  }

  const showIcon = React.useMemo(
    () => variation === "minimal" || variation === "verbose",
    [variation]
  );
  const showText = React.useMemo(
    () => variation === "textOnly" || variation === "verbose",
    [variation]
  );

  const browserSupportsScreenSharing = supportsScreenSharing();

  const [isScreenShareEnabled, setIsScreenShareEnabled] = React.useState(false);

  const onScreenShareChange = React.useCallback(
    (enabled: boolean, isUserInitiated: boolean) => {
      if (!isUserInitiated) return null;
      setIsScreenShareEnabled(enabled);
      playSound(enabled ? "/audio/video_on.mp3" : "/audio/video_off.mp3");
    },
    [setIsScreenShareEnabled]
  );

  const htmlProps = mergeProps({ className: "lk-control-bar" }, props);

  const {
    saveAudioInputEnabled,
    saveVideoInputEnabled,
    saveAudioInputDeviceId,
    saveVideoInputDeviceId,
  } = usePersistentUserChoices({ preventSave: !saveUserChoices });

  const microphoneOnChange = React.useCallback(
    (enabled: boolean, isUserInitiated: boolean) => {
      if (!isUserInitiated) return null;

      playSound(enabled ? "/audio/размут микро.mp3" : "/audio/выкл микро.mp3");
      if (audioMuted) muteAudio(!audioMuted);
      saveAudioInputEnabled(enabled);
    },
    [saveAudioInputEnabled, audioMuted, muteAudio]
  );

  const cameraOnChange = React.useCallback(
    (enabled: boolean, isUserInitiated: boolean) =>
      isUserInitiated ? saveVideoInputEnabled(enabled) : null,
    [saveVideoInputEnabled]
  );

  return (
    <div
      {...htmlProps}
      className={cn("absolute w-full bottom-4  flex justify-center space-x-3")}
    >
      {visibleControls.microphone && (
        <div className="lk-button-group">
          <TooltipAction label="Включите микрофон" side="top">
            <TrackToggle
              source={Track.Source.Microphone}
              showIcon={showIcon}
              onChange={microphoneOnChange}
              onDeviceError={(error) =>
                onDeviceError?.({ source: Track.Source.Microphone, error })
              }
            >
              {showText && "Microphone"}
            </TrackToggle>
          </TooltipAction>
          <div className="lk-button-group-menu">
            {/* микро */}
            <MediaDeviceMenu
              kind="audioinput"
              onActiveDeviceChange={(_kind, deviceId) =>
                saveAudioInputDeviceId(deviceId ?? "default")
              }
            />
          </div>
        </div>
      )}
      {visibleControls.camera && (
        <div className="lk-button-group">
          {/* камеры */}
          <TooltipAction label="Включите камеру" side="top">
            <TrackToggle
              source={Track.Source.Camera}
              showIcon={showIcon}
              onChange={cameraOnChange}
              onDeviceError={(error) =>
                onDeviceError?.({ source: Track.Source.Camera, error })
              }
            >
              {showText && "Camera"}
            </TrackToggle>
          </TooltipAction>

          <div className="lk-button-group-menu">
            <MediaDeviceMenu
              kind="videoinput"
              onActiveDeviceChange={(_kind, deviceId) =>
                saveVideoInputDeviceId(deviceId ?? "default")
              }
            />
          </div>
        </div>
      )}
      {visibleControls.screenShare && browserSupportsScreenSharing && (
        <div className="lk-button-group">
          <TooltipAction label="Продемонстрируйте свой экран" side="top">
            <TrackToggle
              source={Track.Source.ScreenShare}
              captureOptions={{ audio: true, selfBrowserSurface: "include" }}
              showIcon={showIcon}
              onChange={onScreenShareChange}
              onDeviceError={(error) =>
                onDeviceError?.({ source: Track.Source.ScreenShare, error })
              }
            >
              {showText &&
                (isScreenShareEnabled ? "Stop screen share" : "Share screen")}
            </TrackToggle>
          </TooltipAction>
        </div>
      )}
      {controls?.settings && (
        <div className="lk-button-group">
          <SettingToggle>
            {showIcon && (
              <TooltipAction label="Настройки" side="top">
                <Settings className="text-zinc-300" />
              </TooltipAction>
            )}
          </SettingToggle>
        </div>
      )}

      {visibleControls.chat && !isChatOpen && (
        <div className="fixed top-1 right-3">
          <ChatToggle>
            {showIcon && (
              <TooltipAction label="Показать чат" side="bottom" align="end">
                <MessageCircleMore className="text-zinc-300" />
              </TooltipAction>
            )}
          </ChatToggle>
        </div>
      )}
      {visibleControls.leave && (
        <div className="lk-button-group">
          <DisconnectButton selectRoomType={selectRoomType}>
            {showIcon && (
              <LogOut className="h-6 w-6 text-white transition-transform duration-200 ease-in-out hover:scale-125" />
            )}
          </DisconnectButton>
        </div>
      )}
      {/* <StartMediaButton /> */}
    </div>
  );
}
