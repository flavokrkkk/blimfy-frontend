import React from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuRadioGroup,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/shared/ui/contextMenu";
import { Checkbox } from "@/shared/ui/checkbox";
import { FC, PropsWithChildren } from "react";
import {
  TrackReferenceOrPlaceholder,
  useLocalParticipant,
} from "@livekit/components-react";
import { useVolumeActions } from "../../hooks/useVolumeAction";
import { useMicVolume } from "@/entities/mediaRoom/models/context/micVolumeContext";
import { playSound } from "@/shared/helpers/playSound";

interface IContextMenuCurrentParticipant {
  track?: TrackReferenceOrPlaceholder;
}

export const ContextMenuCurrentParticipant: FC<
  PropsWithChildren & IContextMenuCurrentParticipant
> = ({ children }) => {
  const { onMicroChange, enabled } = useVolumeActions();

  const { audioMuted, muteAudio } = useMicVolume();

  const { localParticipant } = useLocalParticipant();

  const isMicrophoneEnabled = localParticipant?.isMicrophoneEnabled ?? false;

  const stopClickPropagationAudio = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();
  };

  const handleToggleAudio = (e: React.MouseEvent<HTMLButtonElement>) => {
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

  const handleToggleMic = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (onMicroChange) {
      onMicroChange?.(e);
    }

    playSound(
      localParticipant.isMicrophoneEnabled
        ? "/audio/размут микро.mp3"
        : "/audio/выкл микро.mp3"
    );
  };

  return (
    <ContextMenu>
      <ContextMenuTrigger className="h-full">{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-80">
        <ContextMenuItem inset className="cursor-pointer">
          Профиль
        </ContextMenuItem>

        <ContextMenuSeparator className="bg-zinc-600" />
        <ContextMenuItem inset>
          Откл.микрофон
          <ContextMenuShortcut>
            <Checkbox
              checked={!enabled}
              onChange={stopClickPropagationAudio}
              onClick={handleToggleMic}
            />
          </ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem inset>
          Откл.звук
          <ContextMenuShortcut>
            <Checkbox
              checked={audioMuted}
              onChange={stopClickPropagationAudio}
              onClick={handleToggleAudio}
            />
          </ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem inset>
          Редактировать личный профиль сервера
        </ContextMenuItem>
        <ContextMenuRadioGroup value="pedro">
          <ContextMenuSub>
            <ContextMenuSubTrigger inset>Приложения</ContextMenuSubTrigger>
            <ContextMenuSubContent className="w-48">
              <ContextMenuItem>No Commands available</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator className="bg-zinc-600" />
        <ContextMenuRadioGroup value="pedro">
          <ContextMenuSub>
            <ContextMenuSubTrigger inset>Переместить в</ContextMenuSubTrigger>
            <ContextMenuSubContent className="w-48">
              <ContextMenuItem>
                Save Page As...
                <ContextMenuShortcut>⇧⌘S</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>Create Shortcut...</ContextMenuItem>
              <ContextMenuItem>Name Window...</ContextMenuItem>
              <ContextMenuSeparator className="bg-zinc-600" />
              <ContextMenuItem>Developer Tools</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuSeparator className="bg-zinc-600" />
        </ContextMenuRadioGroup>
        <ContextMenuItem inset>Показать участников без видео</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
};
