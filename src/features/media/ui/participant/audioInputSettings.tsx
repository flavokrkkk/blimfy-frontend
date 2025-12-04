import { DeviceSelection } from "./deviceSelection";
import { Settings2 } from "lucide-react";
import { useMicVolume } from "@/entities/mediaRoom/models/context/micVolumeContext";
import { useLocalParticipant } from "@livekit/components-react";
import { playSound } from "@/shared/helpers/playSound";
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/shared/ui/dropdownMenu";
import { Slider } from "@/shared/ui/slider";
import { Checkbox } from "@/shared/ui/checkbox";

export const AudioInputSettings: React.FC<{
  devices: MediaDeviceInfo[];
  activeDeviceId: string;
  handleActiveDeviceChange: (deviceId: string) => void;
  hasDefault: boolean;
}> = ({ devices, activeDeviceId, handleActiveDeviceChange, hasDefault }) => {
  const {
    audioVolume,
    micVolume,
    updateAudioVolume,
    updateMicVolume,
    audioMuted,
    muteAudio,
  } = useMicVolume();

  const { localParticipant } = useLocalParticipant();

  const isMicrophoneEnabled = localParticipant?.isMicrophoneEnabled ?? false;

  const handleToggleAudio = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
  };

  const stopClickPropagation = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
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
    <>
      <DeviceSelection
        kind="audioinput"
        devices={devices}
        activeDeviceId={activeDeviceId}
        handleActiveDeviceChange={handleActiveDeviceChange}
        hasDefault={hasDefault}
      />
      <DropdownMenuSeparator className="bg-[#444]" />
      <div className="px-4 py-2 space-y-4">
        <label className="text-sm text-[#dcddde] mb-1 block">
          Громкость микрофона
        </label>
        <Slider
          value={[micVolume]}
          max={100}
          step={1}
          className="w-full"
          onValueChange={(value) => updateMicVolume(value[0])}
        />
      </div>
      <div className="px-4 py-2 pb-3 space-y-4">
        <label className="text-sm text-[#dcddde] mb-1 block">
          Громкость звука
        </label>
        <Slider
          value={[audioVolume]}
          max={100}
          step={1}
          className="w-full"
          onValueChange={(value) => updateAudioVolume(value[0])}
        />
      </div>
      <DropdownMenuSeparator className="bg-[#444]" />
      <DropdownMenuItem className="flex items-center justify-between gap-2 px-4 py-2 cursor-pointer">
        <span>Откл. звук</span>
        <Checkbox
          checked={audioMuted}
          onChange={handleToggleAudio}
          onClick={stopClickPropagation}
        />
      </DropdownMenuItem>
      <DropdownMenuItem className="flex items-center justify-between gap-2 px-4 py-2 pr-[18px] cursor-pointer">
        <span>Настройки голоса</span>
        <Settings2 className="h-4 w-4" />
      </DropdownMenuItem>
    </>
  );
};
