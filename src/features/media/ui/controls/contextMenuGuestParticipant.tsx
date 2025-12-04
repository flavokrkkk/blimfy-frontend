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
import { FC, PropsWithChildren, useCallback } from "react";
import {
  TrackReference,
  TrackReferenceOrPlaceholder,
  usePersistentUserChoices,
  useTrackToggle,
} from "@livekit/components-react";
import { Track } from "livekit-client";
import { Slider } from "@/shared/ui/slider";
import { cn } from "@/shared";
import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { mediaRoomToolSliceSelectors } from "@/entities/mediaRoom/models/store/mediaRoomToolSlice";

interface IContextMenuGuestParticipant {
  track?: TrackReferenceOrPlaceholder;
}

export const ContextMenuGuestParticipant: FC<
  PropsWithChildren & IContextMenuGuestParticipant
> = ({ children, track }) => {
  const volume = useAppSelector(mediaRoomToolSliceSelectors.participantVolume);
  const parseIdTracks = `${
    (track as TrackReference & { id?: string }).id?.split("-")[0]
  }-microphone`;

  const { setParticipantVolume } = useActions();

  const { saveAudioInputEnabled } = usePersistentUserChoices({
    preventSave: false,
  });

  const microphoneOnChange = useCallback(
    (enabled: boolean, isUserInitiated: boolean) =>
      isUserInitiated ? saveAudioInputEnabled(enabled) : null,
    [saveAudioInputEnabled]
  );

  const { buttonProps, enabled } = useTrackToggle({
    source: Track.Source.Microphone,
    onChange: microphoneOnChange,
  });

  const handleToggleMic = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
  };

  const stopClickPropagation = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (buttonProps.onClick) {
      buttonProps.onClick?.(e);
    }
  };

  const handleVolumeChange = (newValue: number[]) => {
    const volume = newValue[0];
    setParticipantVolume({
      trackId: parseIdTracks,
      volume: volume,
    });
  };
  return (
    <ContextMenu>
      <ContextMenuTrigger className="h-full">{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-80">
        <ContextMenuItem inset className="cursor-pointer">
          Профиль
        </ContextMenuItem>
        <ContextMenuItem inset className="cursor-pointer">
          Написать сообщение
        </ContextMenuItem>
        <ContextMenuItem inset className="cursor-pointer">
          Позвонить
        </ContextMenuItem>
        <ContextMenuSeparator className="bg-zinc-600" />
        <ContextMenuItem
          inset
          className="cursor-pointer hover:dark:bg-[#2B2D31] flex flex-col items-start space-y-4 "
        >
          <h2>Громкость пользователя</h2>
          <Slider
            value={[volume[parseIdTracks] ?? 50]}
            onValueChange={handleVolumeChange}
            max={100}
            step={1}
            className={cn("")}
          />
        </ContextMenuItem>
        <ContextMenuSeparator className="bg-zinc-600" />
        <ContextMenuItem inset>
          Откл.микрофон
          <ContextMenuShortcut>
            <Checkbox
              checked={!enabled}
              onChange={handleToggleMic}
              onClick={stopClickPropagation}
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
        <ContextMenuItem inset className="text-rose-500">
          Заблокировать
        </ContextMenuItem>
        <ContextMenuSeparator className="bg-zinc-600" />
        <ContextMenuItem inset>Показать участников без видео</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
};
