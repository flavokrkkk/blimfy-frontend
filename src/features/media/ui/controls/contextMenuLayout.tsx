import { FC, PropsWithChildren } from "react";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { mediaRoomSelectors } from "@/entities/mediaRoom/models/store/mediaRoomSlice";
import { TrackReferenceOrPlaceholder } from "@livekit/components-react";
import { contextMenu } from "../../libs/contextMenu";
import { Track } from "livekit-client";

export const ContextMenuLayout: FC<
  PropsWithChildren & {
    participantId: string;
    track: TrackReferenceOrPlaceholder;
  }
> = ({ children, participantId, track }) => {
  const currentUser = useAppSelector(mediaRoomSelectors.currentUser);
  const ContextMenuCurrent =
    contextMenu[track.source as Track.Source.Camera | Track.Source.ScreenShare]
      .current;
  const ContextMenuGuest =
    contextMenu[track.source as Track.Source.Camera | Track.Source.ScreenShare]
      .guest;

  return participantId !== currentUser?.id ? (
    <ContextMenuGuest track={track}>{children}</ContextMenuGuest>
  ) : (
    <ContextMenuCurrent track={track}>{children}</ContextMenuCurrent>
  );
};
