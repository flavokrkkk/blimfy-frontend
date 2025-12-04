import { playSound } from "@/shared/helpers/playSound";
import { useActions } from "@/shared/hooks/useActions";
import { useVoiceConnect } from "@/shared/hooks/useVoiceConnect";
import {
  DisconnectButtonProps,
  useDisconnectButton,
} from "@livekit/components-react";

export const useDisconnect = (
  roomType: "" | "conversation" | "channel",
  props?: DisconnectButtonProps
) => {
  const { disconnectFromRoom, resetMemberInRoom } = useActions();

  const {
    buttonProps: { onClick, disabled },
  } = useDisconnectButton(props ?? {});
  const { handleVideoChange } = useVoiceConnect();

  const handleDisconnect = () => {
    onClick();
    if (roomType === "channel") {
      resetMemberInRoom();
    }

    if (roomType === "conversation") {
      handleVideoChange();
    }
    disconnectFromRoom();

    playSound("/audio/выход.mp3");
  };

  return {
    disabled,
    handleDisconnect,
  };
};
