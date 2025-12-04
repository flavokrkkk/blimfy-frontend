import { AudioInputSettings } from "../ui/participant/audioInputSettings";
import { VideoInputSettings } from "../ui/participant/videoInputSettings";
import { AudioOutputSettings } from "../ui/participant/audioOutputSettings";

export const kindSetting: Record<
  MediaDeviceKind,
  React.FC<{
    devices: MediaDeviceInfo[];
    activeDeviceId: string;
    handleActiveDeviceChange: (deviceId: string) => void;
    hasDefault: boolean;
  }>
> = {
  audioinput: AudioInputSettings,
  videoinput: VideoInputSettings,
  audiooutput: AudioOutputSettings,
};
