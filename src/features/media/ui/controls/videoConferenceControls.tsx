import { ControlBar } from "../controlBar";

export const VideoConferenceControls: React.FC<{
  selectRoomType: "" | "conversation" | "channel";
  SettingsComponent: React.ComponentType | undefined;
}> = ({ selectRoomType, SettingsComponent }) => {
  return (
    <ControlBar
      selectRoomType={selectRoomType}
      controls={{ chat: true, settings: !!SettingsComponent }}
    />
  );
};
