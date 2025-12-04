import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/shared/ui/dropdownMenu";
import { DeviceSelection } from "./deviceSelection";
import { Settings2 } from "lucide-react";
import { Slider } from "@/shared/ui/slider";

export const AudioOutputSettings: React.FC<{
  devices: MediaDeviceInfo[];
  activeDeviceId: string;
  handleActiveDeviceChange: (deviceId: string) => void;
  hasDefault: boolean;
}> = ({ devices, activeDeviceId, handleActiveDeviceChange, hasDefault }) => (
  <>
    <DeviceSelection
      kind="audiooutput"
      devices={devices}
      activeDeviceId={activeDeviceId}
      handleActiveDeviceChange={handleActiveDeviceChange}
      hasDefault={hasDefault}
    />
    <DropdownMenuSeparator className="bg-[#444]" />
    <div className="px-4 py-2 pb-3 space-y-4">
      <label className="text-sm text-[#dcddde] mb-1 block">
        Громкость звука
      </label>
      <Slider
        defaultValue={[50]}
        max={100}
        step={1}
        className="w-full"
        onValueChange={(value) => console.log("Audio volume:", value)}
      />
    </div>
    <DropdownMenuItem className="flex items-center justify-between gap-2 px-4 py-2 pr-[18px] cursor-pointer">
      <span>Настройки голоса</span>
      <Settings2 className="h-4 w-4" />
    </DropdownMenuItem>
  </>
);
