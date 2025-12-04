import {
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
} from "@/shared/ui/dropdownMenu";
import { DropdownMenuSubContent } from "@radix-ui/react-dropdown-menu";
import { MicOff, VideoOff } from "lucide-react";

export const DeviceSelection: React.FC<{
  kind: MediaDeviceKind;
  devices: MediaDeviceInfo[];
  activeDeviceId: string;
  handleActiveDeviceChange: (deviceId: string) => void;
  hasDefault: boolean;
}> = ({
  kind,
  devices,
  activeDeviceId,
  handleActiveDeviceChange,
  hasDefault,
}) => {
  const isActive = (
    deviceId: string,
    activeDeviceId: string,
    index: number
  ) => {
    return (
      deviceId === activeDeviceId ||
      (!hasDefault && index === 0 && activeDeviceId === "default")
    );
  };

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger className="px-4 py-2 flex items-center justify-between">
        {kind === "audioinput"
          ? "Выберите микрофон"
          : kind === "videoinput"
          ? "Выберите камеру"
          : "Выберите устройство"}
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent className="w-[325px] ml-2 text-zinc-300 bg-[#2B2D31] rounded-lg">
        {devices.length > 0 ? (
          devices.map((device, index) => (
            <DropdownMenuItem
              key={device.deviceId}
              onClick={() => handleActiveDeviceChange(device.deviceId)}
              className={`px-4 py-2 h-10 flex items-center font-medium text-[13px] truncate ${
                isActive(device.deviceId, activeDeviceId, index)
                  ? "bg-indigo-500 text-white"
                  : ""
              }`}
            >
              <span className="truncate">{device.label}</span>
            </DropdownMenuItem>
          ))
        ) : (
          <DropdownMenuItem
            disabled
            className="flex items-center gap-2 px-4 py-2 text-zinc-300 opacity-50"
          >
            {kind === "audioinput" ? (
              <MicOff className="w-4 h-4" />
            ) : kind === "videoinput" ? (
              <VideoOff className="w-4 h-4" />
            ) : (
              <MicOff className="w-4 h-4" />
            )}
            <span className="text-sm">
              Нет доступных{" "}
              {kind === "audioinput"
                ? "микрофонов"
                : kind === "videoinput"
                ? "камер"
                : "устройств"}
            </span>
          </DropdownMenuItem>
        )}
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
};
