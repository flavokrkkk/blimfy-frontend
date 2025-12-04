import { Track } from "livekit-client";
import { ContextMenuCurrentParticipant } from "../ui/controls/contextMenuCurrentParticipant";
import { ContextMenuGuestParticipant } from "../ui/controls/contextMenuGuestParticipant";
import ContextMenuCurrentShare from "../ui/controls/contextMenuCurrentShare";
import ContextMenuGuestShare from "../ui/controls/contextMenuGuestShare";

export const contextMenu: Record<
  Track.Source.ScreenShare | Track.Source.Camera,
  {
    current: typeof ContextMenuCurrentParticipant;
    guest: typeof ContextMenuCurrentParticipant;
  }
> = {
  [Track.Source.Camera]: {
    current: ContextMenuCurrentParticipant,
    guest: ContextMenuGuestParticipant,
  },
  [Track.Source.ScreenShare]: {
    current: ContextMenuCurrentShare,
    guest: ContextMenuGuestShare,
  },
};
