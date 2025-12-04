import { cn } from "@/shared";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { Checkbox } from "@/shared/ui/checkbox";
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
import { Slider } from "@/shared/ui/slider";
import {
  TrackReference,
  TrackReferenceOrPlaceholder,
  useFocusToggle,
} from "@livekit/components-react";
import { ScreenShareOff } from "lucide-react";
import { FC, PropsWithChildren, useCallback } from "react";
import { mediaRoomToolSliceSelectors } from "../../../../entities/mediaRoom/models/store/mediaRoomToolSlice";
import { useActions } from "@/shared/hooks/useActions";

interface IContextMenuGuestShare {
  track?: TrackReferenceOrPlaceholder;
}

const ContextMenuGuestShare: FC<PropsWithChildren & IContextMenuGuestShare> = ({
  children,
  track,
}) => {
  const {
    mergedProps: { onClick },
  } = useFocusToggle({
    trackRef: track,
    props: {},
  });

  const volume = useAppSelector(mediaRoomToolSliceSelectors.participantVolume);

  const { setParticipantVolume } = useActions();
  const parseIdTracks = (track as TrackReference & { id?: string }).id ?? "";

  const handleVolumeChange = useCallback(
    (newValue: number[]) => {
      const volume = newValue[0];
      console.log(volume);
      setParticipantVolume({
        trackId: parseIdTracks,
        volume: volume,
      });
    },
    [parseIdTracks]
  );

  return (
    <ContextMenu>
      <ContextMenuTrigger className="h-full">{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-60">
        <button className="w-full" onClick={onClick}>
          <ContextMenuItem inset className="cursor-pointer">
            Прекратить просмотр
            <ContextMenuShortcut>
              <ScreenShareOff className="w-5 h-5" />
            </ContextMenuShortcut>
          </ContextMenuItem>
        </button>

        <ContextMenuSeparator className="bg-zinc-600" />

        <ContextMenuItem inset>
          Откл.микрофон
          <ContextMenuShortcut>
            <Checkbox />
          </ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem
          inset
          className="cursor-pointer hover:dark:bg-[#2B2D31] flex flex-col items-start space-y-4 "
        >
          <h2>Громкость стрима</h2>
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
          Приглушение стрима
          <ContextMenuShortcut>
            <Checkbox />
          </ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem
          inset
          className="cursor-pointer hover:dark:bg-[#2B2D31] flex flex-col items-start space-y-4 "
        >
          <h2>Сила приглушения стрима</h2>
          <Slider defaultValue={[50]} max={100} step={1} className={cn("")} />
        </ContextMenuItem>
        <ContextMenuSeparator className="bg-zinc-600" />
        <ContextMenuRadioGroup value="pedro">
          <ContextMenuSub>
            <ContextMenuSubTrigger inset>
              Другие настройки
            </ContextMenuSubTrigger>
            <ContextMenuSubContent className="w-48">
              <ContextMenuItem className="cursor-pointer">
                Сообщить о проблеме
              </ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
};

export default ContextMenuGuestShare;
