import * as React from "react";
import {
  RoomEvent,
  type LocalAudioTrack,
  type LocalVideoTrack,
} from "livekit-client";
import {
  useMaybeRoomContext,
  useMediaDeviceSelect,
} from "@livekit/components-react";
import { mergeProps } from "@/shared/libs/utils/mergeProps";

import "../styles/media.css";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdownMenu";
import { kindSetting } from "../../libs/kindContent";
export interface MediaDeviceSelectProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onError"> {
  kind: MediaDeviceKind;
  onActiveDeviceChange?: (deviceId: string) => void;
  onDeviceListChange?: (devices: MediaDeviceInfo[]) => void;
  onDeviceSelectError?: (e: Error) => void;
  initialSelection?: string;

  exactMatch?: boolean;
  track?: LocalAudioTrack | LocalVideoTrack;
  requestPermissions?: boolean;
  onError?: (e: Error) => void;
}

export const MediaDeviceSelect: (
  props: MediaDeviceSelectProps &
    React.RefAttributes<HTMLDivElement> &
    React.PropsWithChildren
) => React.ReactNode = React.forwardRef<HTMLDivElement, MediaDeviceSelectProps>(
  function MediaDeviceSelect(
    {
      kind,
      initialSelection,
      onActiveDeviceChange,
      onDeviceListChange,
      onDeviceSelectError,
      exactMatch,
      track,
      requestPermissions,
      onError,
      ...props
    }: MediaDeviceSelectProps,
    ref
  ) {
    const room = useMaybeRoomContext();
    const handleError = React.useCallback(
      (e: Error) => {
        if (room) {
          room.emit(RoomEvent.MediaDevicesError, e);
        }
        onError?.(e);
      },
      [room, onError]
    );
    const { devices, activeDeviceId, setActiveMediaDevice, className } =
      useMediaDeviceSelect({
        kind,
        room,
        track,
        requestPermissions,
        onError: handleError,
      });
    React.useEffect(() => {
      if (initialSelection !== undefined) {
        setActiveMediaDevice(initialSelection);
      }
    }, [setActiveMediaDevice]);

    React.useEffect(() => {
      if (typeof onDeviceListChange === "function") {
        onDeviceListChange(devices);
      }
    }, [onDeviceListChange, devices]);

    React.useEffect(() => {
      if (activeDeviceId && activeDeviceId !== "") {
        onActiveDeviceChange?.(activeDeviceId);
      }
    }, [activeDeviceId]);

    const handleActiveDeviceChange = async (deviceId: string) => {
      try {
        await setActiveMediaDevice(deviceId, { exact: exactMatch });
      } catch (e) {
        if (e instanceof Error) {
          onDeviceSelectError?.(e);
        } else {
          throw e;
        }
      }
    };
    const mergedProps = React.useMemo(
      () => mergeProps(props, { className }, { className: "lk-list" }),
      [className, props]
    );

    const hasDefault = !!devices.find((info) =>
      info.label.toLowerCase().startsWith("default")
    );

    const SettingsComponent = kindSetting[kind];

    return (
      <div ref={ref} {...mergedProps}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>{props.children}</DropdownMenuTrigger>
          <DropdownMenuContent className="w-72 text-[#dcddde] rounded-lg shadow-lg">
            <SettingsComponent
              devices={devices}
              activeDeviceId={activeDeviceId}
              handleActiveDeviceChange={handleActiveDeviceChange}
              hasDefault={hasDefault}
            />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }
);
