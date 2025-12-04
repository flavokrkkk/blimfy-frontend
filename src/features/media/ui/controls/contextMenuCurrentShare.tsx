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
import {
  TrackReferenceOrPlaceholder,
  useFocusToggle,
  useLocalParticipant,
} from "@livekit/components-react";
import { ScreenShare, ScreenShareOff } from "lucide-react";
import { FC, PropsWithChildren } from "react";

interface IContextMenuCurrentShare {
  track?: TrackReferenceOrPlaceholder;
}

const ContextMenuCurrentShare: FC<
  PropsWithChildren & IContextMenuCurrentShare
> = ({ children, track }) => {
  const {
    mergedProps: { onClick },
    inFocus,
  } = useFocusToggle({
    trackRef: track,
    props: {},
  });

  const { localParticipant } = useLocalParticipant();

  const handleCloseStream = () => localParticipant.setScreenShareEnabled(false);
  const handleOpenStream = (event: React.MouseEvent<HTMLButtonElement>) => {
    handleCloseStream();
    localParticipant.setScreenShareEnabled(true);
    if (inFocus) {
      onClick(event);
    }
  };

  return (
    <ContextMenu>
      <ContextMenuTrigger className="h-full">{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-60">
        <button className="w-full" onClick={handleCloseStream}>
          <ContextMenuItem inset className="cursor-pointer">
            Прекратить стрим
            <ContextMenuShortcut>
              <ScreenShareOff className="w-5 h-5" />
            </ContextMenuShortcut>
          </ContextMenuItem>
        </button>
        <button className="w-full" onClick={handleOpenStream}>
          <ContextMenuItem inset className="cursor-pointer">
            Изменить источник
            <ContextMenuShortcut>
              <ScreenShare className="w-5 h-5" />
            </ContextMenuShortcut>
          </ContextMenuItem>
        </button>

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

export default ContextMenuCurrentShare;
