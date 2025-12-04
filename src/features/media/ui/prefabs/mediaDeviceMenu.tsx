import { computeMenuPosition, wasClickOutside } from "@livekit/components-core";
import * as React from "react";
import { log } from "@livekit/components-core";
import type { LocalAudioTrack, LocalVideoTrack } from "livekit-client";
import { cn } from "@/shared";
import { ChevronDown, ChevronUp } from "lucide-react";
import { MediaDeviceSelect } from "../controls/mediaDeviceSelect";

export interface MediaDeviceMenuProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  kind?: MediaDeviceKind;
  initialSelection?: string;
  onActiveDeviceChange?: (kind: MediaDeviceKind, deviceId: string) => void;
  tracks?: Partial<
    Record<MediaDeviceKind, LocalAudioTrack | LocalVideoTrack | undefined>
  >;
  requestPermissions?: boolean;
}

export function MediaDeviceMenu({
  kind,
  initialSelection,
  onActiveDeviceChange,
  tracks,
  requestPermissions = false,
  ...props
}: MediaDeviceMenuProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [devices, setDevices] = React.useState<MediaDeviceInfo[]>([]);
  const [updateRequired, setUpdateRequired] = React.useState<boolean>(true);
  const [needPermissions, setNeedPermissions] =
    React.useState(requestPermissions);

  const handleActiveDeviceChange = (
    kind: MediaDeviceKind,
    deviceId: string
  ) => {
    log.debug("handle device change");
    setIsOpen(false);
    onActiveDeviceChange?.(kind, deviceId);
  };
  const button = React.useRef<HTMLButtonElement>(null);
  const tooltip = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
    if (isOpen) {
      setNeedPermissions(true);
    }
  }, [isOpen]);

  React.useLayoutEffect(() => {
    if (button.current && tooltip.current && (devices || updateRequired)) {
      //@ts-ignore
      computeMenuPosition(button.current, tooltip.current).then(({ x, y }) => {
        if (tooltip.current) {
          Object.assign(tooltip.current.style, {
            left: `${x}px`,
            top: `${y}px`,
          });
        }
      });
    }
    setUpdateRequired(false);
  }, [button, tooltip, devices, updateRequired]);

  const handleClickOutside = React.useCallback(
    (event: MouseEvent) => {
      if (!tooltip.current) {
        return;
      }
      if (event.target === button.current) {
        return;
      }
      if (isOpen && wasClickOutside(tooltip.current, event)) {
        setIsOpen(false);
      }
    },
    [isOpen, tooltip, button]
  );

  React.useEffect(() => {
    document.addEventListener<"click">("click", handleClickOutside);
    window.addEventListener<"resize">("resize", () => setUpdateRequired(true));
    return () => {
      document.removeEventListener<"click">("click", handleClickOutside);
      window.removeEventListener<"resize">("resize", () =>
        setUpdateRequired(true)
      );
    };
  }, [handleClickOutside, setUpdateRequired]);

  return (
    <>
      <MediaDeviceSelect
        kind={kind || "audioinput"}
        initialSelection={initialSelection}
        onActiveDeviceChange={(deviceId) =>
          handleActiveDeviceChange(kind || "audioinput", deviceId)
        }
        onDeviceListChange={setDevices}
        track={tracks?.[kind || "audioinput"]}
        requestPermissions={needPermissions}
      >
        <button
          aria-pressed={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "rounded-full absolute -left-5 top-8 border-4 border-zinc-700 w-6 h-6 flex items-center justify-center bg-zinc-500 hover:bg-zinc-600",
            "transition-colors shadow-md text-white",
            "hover:scale-105 active:scale-95 transform transition-transform duration-100",
            isOpen && "bg-zinc-700/60 hover:bg-zinc-600",
            props.disabled && "opacity-50 cursor-not-allowed"
          )}
          disabled={props.disabled}
          {...props}
        >
          {isOpen ? (
            <ChevronUp className="h-5 w-5" />
          ) : (
            <ChevronDown className="h-5 w-5" />
          )}
        </button>
      </MediaDeviceSelect>
    </>
  );
}
