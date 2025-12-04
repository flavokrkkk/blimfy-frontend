import { JSX } from "react";
import { ServerCreateModal } from "../../../features/server/ui/serverCreateModal";
import { ServerInviteModal } from "@/features/server/ui/serverInviteModal";
import { ChannelCreateModal } from "@/features/channel/ui/channelCreateModal";
import { ChannelDeleteModal } from "@/features/channel/ui/channelDeleteModal";
import { ServerDeleteModal } from "@/features/server/ui/serverDeleteModal";
import { ServerLeaveModal } from "@/features/server/ui/serverLeaveModal";
import ChatMessageFileModal from "@/features/chat/ui/chatMesageFileModal";
import { ChatDeleteMessageModal } from "@/features/chat/ui/chatDeleteMessageModal";
import FileViewerModal from "@/features/file/ui/fileViewerModal";
import { ChatPinnedMessageModal } from "@/features/chat/ui/chatPinnedMessageModal";

export const enum EModalVariables {
  CREATE_SERVER = "createServer",
  INVITE = "invite",
  CREATE_CHANNEL = "createChannel",
  LEAVE_SERVER = "leaveServer",
  DELETE_SERVER = "deleteServer",
  DELETE_CHANNEL = "deleteChannel",
  MESSAGE_FILE = "messageFile",
  DELETE_MESSAGE = "deleteMessage",
  VIEW_IMAGE = "viewImage",
  PINNED_MESSAGE = "pinnedMessage",
}

export const modalComponents: Record<EModalVariables, JSX.Element> = {
  [EModalVariables.CREATE_SERVER]: <ServerCreateModal />,
  [EModalVariables.INVITE]: <ServerInviteModal />,
  [EModalVariables.CREATE_CHANNEL]: <ChannelCreateModal />,
  [EModalVariables.LEAVE_SERVER]: <ServerLeaveModal />,
  [EModalVariables.DELETE_SERVER]: <ServerDeleteModal />,
  [EModalVariables.DELETE_CHANNEL]: <ChannelDeleteModal />,
  [EModalVariables.MESSAGE_FILE]: <ChatMessageFileModal />,
  [EModalVariables.DELETE_MESSAGE]: <ChatDeleteMessageModal />,
  [EModalVariables.VIEW_IMAGE]: <FileViewerModal />,
  [EModalVariables.PINNED_MESSAGE]: <ChatPinnedMessageModal />,
};

export const getModalComponent = (type: EModalVariables): React.ReactNode => {
  return modalComponents[type];
};
