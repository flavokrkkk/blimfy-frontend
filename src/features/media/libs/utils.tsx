import { cn } from "@/shared";
import { Track } from "livekit-client";
import { Mic, MicOff, ScreenShare, Video, VideoOff } from "lucide-react";

export function getSourceIcon(source: Track.Source, enabled: boolean) {
  const baseIconClass =
    "h-6 w-6 text-white transition-transform duration-200 ease-in-out hover:scale-125";

  switch (source) {
    case Track.Source.Microphone:
      return enabled ? (
        <Mic className={cn(baseIconClass, "animate-pulse-scale")} />
      ) : (
        <MicOff className={cn(baseIconClass, "animate-fade-in")} />
      );
    case Track.Source.Camera:
      return enabled ? (
        <Video className={cn(baseIconClass, "animate-pulse-scale")} />
      ) : (
        <VideoOff className={cn(baseIconClass, "animate-fade-in")} />
      );
    case Track.Source.ScreenShare:
      return (
        <ScreenShare
          className={cn(
            baseIconClass,
            enabled ? "animate-pulse-scale" : "animate-fade-in"
          )}
        />
      );
    default:
      return null;
  }
}

export function getSourceIconTrack(source: Track.Source, enabled: boolean) {
  const baseIconClass = "w-5 h-5 cursor-pointer";

  switch (source) {
    case Track.Source.Microphone:
      return enabled ? (
        <Mic className={cn(baseIconClass)} />
      ) : (
        <MicOff className={cn(baseIconClass)} />
      );
    case Track.Source.Camera:
      return enabled ? (
        <Video className={cn(baseIconClass)} />
      ) : (
        <VideoOff className={cn(baseIconClass)} />
      );
    case Track.Source.ScreenShare:
      return <ScreenShare className={cn(baseIconClass)} />;
    default:
      return null;
  }
}
