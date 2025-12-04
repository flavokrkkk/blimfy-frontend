import { useMicVolume } from "@/entities/mediaRoom/models/context/micVolumeContext";
import { mediaRoomSelectors } from "@/entities/mediaRoom/models/store/mediaRoomSlice";
import { useDisconnect } from "@/features/media/hooks/useDisconnect";
import { cn } from "@/shared";
import { playSound } from "@/shared/helpers/playSound";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import NoiceIcon from "@/shared/libs/icons/noiceIcon";
import TooltipAction from "@/shared/ui/tooltipAction";
import { useLocalParticipant } from "@livekit/components-react";
import {
  HeadphoneOff,
  Headphones,
  Mic,
  MicOff,
  Monitor,
  PhoneOff,
  Video,
  Wifi,
} from "lucide-react";
import { FC } from "react";

interface IUserMediaControl {
  roomType: "" | "conversation" | "channel";
}

export const UserMediaControl: FC<IUserMediaControl> = ({ roomType }) => {
  const { audioMuted, muteAudio } = useMicVolume();
  const currentRoom = useAppSelector(mediaRoomSelectors.selectRoom);
  const { handleDisconnect } = useDisconnect(roomType);

  const { localParticipant } = useLocalParticipant();

  const isScreenShareEnabled = localParticipant?.isScreenShareEnabled ?? false;
  const isMicrophoneEnabled = localParticipant?.isMicrophoneEnabled ?? false;

  const handleToggleMic = () => {
    localParticipant.setMicrophoneEnabled(
      !localParticipant.isMicrophoneEnabled
    );

    if (audioMuted) {
      muteAudio(!audioMuted);
    }

    playSound(
      localParticipant.isMicrophoneEnabled
        ? "/audio/выкл микро.mp3"
        : "/audio/размут микро.mp3"
    );
  };

  const handleStopScreenShare = () => {
    localParticipant.setScreenShareEnabled(!isScreenShareEnabled);
    playSound("/audio/video_off.mp3");
  };

  const handleAudioMute = () => {
    muteAudio(!audioMuted);
    if (isMicrophoneEnabled) {
      localParticipant.setMicrophoneEnabled(
        !localParticipant.isMicrophoneEnabled
      );
    }

    playSound(
      !audioMuted ? "/audio/заглушить звук.mp3" : "/audio/вкл звук.mp3"
    );
  };

  return (
    <div className="shadow-lg border border-[#ffffff08]">
      {isScreenShareEnabled && (
        <div
          className={cn(
            "px-1.5 py-3",
            "border-b border-[#ffffff08] rounded-t-xl bg-opacity-80 flex items-center justify-between",
            "animate-slide-in"
          )}
        >
          <div className="flex items-center gap-3 relative z-10">
            <div
              className={cn(
                "p-2 py-3 px-4 rounded-md bg-[#5865f2] text-white shadow-[0_0_8px_#5865f2] relative",
                "transition-all duration-300 hover:shadow-[0_0_12px_#5865f2]"
              )}
            >
              <Video className="h-4 w-4 animate-pulse" />
              <div className="absolute inset-0 rounded-md bg-[#5865f2] opacity-30 blur-md" />
            </div>

            <div className="flex items-center gap-2">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-white tracking-wide">
                  Экран
                </span>
                <span className="text-xs text-zinc-400 font-mono"></span>
              </div>
              <div className="h-1.5 w-1.5 rounded-full bg-[#f23f43] animate-pulse" />
            </div>
          </div>

          <TooltipAction label="Прекратить стрим" side="top">
            <button
              onClick={handleStopScreenShare}
              className={cn(
                "p-2 px-4 rounded-xl bg-green-700 hover:bg-green-800 text-white transition-all duration-200 relative z-10"
              )}
            >
              <Monitor className="h-4 w-4" />
            </button>
          </TooltipAction>
        </div>
      )}

      <div className="px-1.5 py-2 space-y-2">
        <div>
          <section className="flex  items-center justify-between rounded-lg transition-shadow duration-300">
            <div className="flex items-center space-x-2">
              <span className="relative group">
                <Wifi
                  className="w-5 h-5 text-green-400 rotate-45 transition-transform duration-300 group-hover:scale-110 group-hover:text-green-300"
                  strokeWidth={2}
                />
                <span className="absolute inset-0 rounded-full bg-green-400/20 opacity-0 group-hover:opacity-100 group-hover:animate-ping" />
              </span>
              <p className="text-[13px] text-green-400 tracking-wide animate-fade-in">
                Голосовая связь подключена
              </p>
            </div>
            <span className="px-3">
              <NoiceIcon />
            </span>
          </section>
          <p className="text-[13px] text-zinc-400 px-1 tracking-wide animate-fade-in">
            {currentRoom?.name} / Blimfy-server
          </p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <TooltipAction label="Отключить микрофон" side="top">
              <button
                className={`p-2 px-4 rounded-xl transition-all ${
                  !isMicrophoneEnabled
                    ? "bg-[#f23f43]/20 text-[#f23f43] shadow-inner"
                    : "bg-zinc-700/80 hover:bg-zinc-700/80 text-white"
                }`}
                onClick={handleToggleMic}
              >
                {!isMicrophoneEnabled ? (
                  <MicOff className="h-4 w-4 text-zinc-400 hover:text-zinc-300 transition" />
                ) : (
                  <Mic className="h-4 w-4 text-zinc-400 0 hover:text-zinc-300 transition" />
                )}
              </button>
            </TooltipAction>

            <TooltipAction label="Отключить звук" side="top">
              <button
                className={`p-2 px-4 rounded-xl transition-all ${
                  audioMuted
                    ? "bg-[#f23f43]/20 text-[#f23f43] shadow-inner"
                    : "bg-zinc-700/80 hover:bg-zinc-700/80 text-white"
                }`}
                onClick={handleAudioMute}
              >
                {!audioMuted ? (
                  <Headphones className="h-4 w-4 text-zinc-400 hover:text-zinc-300 transition" />
                ) : (
                  <HeadphoneOff className="h-4 w-4 text-zinc-400 hover:text-zinc-300 transition" />
                )}
              </button>
            </TooltipAction>

            {/* <TooltipAction label="Настройки пользователя" side="top">
              <button className="p-2 px-4 rounded-xl bg-zinc-700/80 hover:bg-zinc-700/80 text-white transition-all">
                <Settings className="h-4 w-4 text-zinc-400 hover:text-zinc-300 transition" />
              </button>
            </TooltipAction> */}
          </div>

          <TooltipAction label="Отключиться" side="top">
            <button
              onClick={handleDisconnect}
              className="p-2 px-4 rounded-xl bg-zinc-700/80 hover:bg-zinc-700/70 text-white0"
            >
              <PhoneOff className="h-4 w-4 text-zinc-400 hover:text-zinc-300 transition" />
            </button>
          </TooltipAction>
        </div>
      </div>
    </div>
  );
};
