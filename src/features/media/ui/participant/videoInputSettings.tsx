import { DropdownMenuItem } from "@/shared/ui/dropdownMenu";
import { DeviceSelection } from "./deviceSelection";
import { Settings2 } from "lucide-react";

export const VideoInputSettings: React.FC<{
  devices: MediaDeviceInfo[];
  activeDeviceId: string;
  handleActiveDeviceChange: (deviceId: string) => void;
  hasDefault: boolean;
}> = ({ devices, activeDeviceId, handleActiveDeviceChange, hasDefault }) => (
  <>
    <DeviceSelection
      kind="videoinput"
      devices={devices}
      activeDeviceId={activeDeviceId}
      handleActiveDeviceChange={handleActiveDeviceChange}
      hasDefault={hasDefault}
    />
    <DropdownMenuItem className="flex items-center justify-between gap-2 px-4 py-2 pr-[18px] cursor-pointer">
      <span>Настройки голоса</span>
      <Settings2 className="h-4 w-4" />
    </DropdownMenuItem>
  </>
);
