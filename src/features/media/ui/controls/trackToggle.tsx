import type {
  CaptureOptionsBySource,
  ToggleSource,
} from "@livekit/components-core";
import * as React from "react";
import { Track, TrackPublishOptions } from "livekit-client";
import { cn } from "@/shared";
import { getSourceIcon } from "../../libs/utils";
import { useTrackToggle } from "@livekit/components-react";

export interface TrackToggleProps<T extends ToggleSource>
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  source: T;
  showIcon?: boolean;
  initialState?: boolean;
  onChange?: (enabled: boolean, isUserInitiated: boolean) => void;
  captureOptions?: CaptureOptionsBySource<T>;
  publishOptions?: TrackPublishOptions;
  onDeviceError?: (error: Error) => void;
}

export const TrackToggle: <T extends ToggleSource>(
  props: TrackToggleProps<T> & React.RefAttributes<HTMLButtonElement>
) => React.ReactNode = React.forwardRef(function TrackToggle<
  T extends ToggleSource
>(
  { source, className, showIcon, ...props }: TrackToggleProps<T>,
  ref: React.ForwardedRef<HTMLButtonElement>
) {
  const { buttonProps, enabled } = useTrackToggle({ source, ...props });
  const [isClient, setIsClient] = React.useState(false);
  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const buttonColor = () => {
    if (!enabled) return "bg-zinc-700/60 hover:bg-zinc-600";
    switch (source) {
      case Track.Source.ScreenShare:
        return "bg-emerald-600 hover:bg-emerald-600";
      default:
        return "bg-red-500 text-[#43b581] hover:bg-red-600";
    }
  };
  return (
    isClient && (
      <button
        ref={ref}
        {...buttonProps}
        className={cn(
          "rounded-full w-14 h-14 flex items-center justify-center transition-colors shadow-md",
          "hover:scale-105 active:scale-95 transform transition-transform duration-100",
          buttonColor(),
          className
        )}
      >
        {(showIcon ?? true) && getSourceIcon(source, enabled)}
      </button>
    )
  );
});
