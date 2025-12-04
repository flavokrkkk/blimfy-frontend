import { IChannelMessage } from "@/entities/channel/types/types";
import { UserAvatar } from "@/features/user/ui/userAvatar";
import { Dispatch, FC, memo, SetStateAction, useCallback } from "react";
import { ChannelMessage } from "./channelMessage";
import { useMessageHelper } from "../hooks/useChannelMessageHelper";
import { MessageHeader } from "./channelMessageHeader";
import { useNavigate } from "react-router-dom";
import { useChangeMessage } from "../hooks/useChangeChannelMessage";
import { ChatMessageForm } from "@/features/chat/ui/chatMessageForm";
import { MessagePanel } from "./channelMessagePanel";
import { ICurrentUser } from "@/entities/user/types";
import { Separator } from "@/shared/ui/separator";
import { ChatMessageMenu } from "@/features/chat/ui/chatMessageMenu";

interface IChatItem {
  editMessageId: string;
  message: IChannelMessage;
  currentUser: ICurrentUser;
  isUpdated: boolean;
  mode?: "pinned" | "chat";
  shouldAddDivider?: boolean;
  setIsEditing: Dispatch<SetStateAction<string>>;
}

export const ChannelMessageItem: FC<IChatItem> = memo(
  ({
    message,
    mode = "chat",
    currentUser,
    isUpdated,
    shouldAddDivider,
    editMessageId,
    setIsEditing,
  }) => {
    const navigate = useNavigate();

    const { timestamp, formattedDate } = useMessageHelper({
      createdDate: message.createdDate,
      // fileUrl: message.fileUrl,
      fileUrl: "",
    });

    const {
      isPending,
      form,
      onSubmit,
      toggleEdit,
      onPinnedMessage,
      handleOpenDeleteModal,
    } = useChangeMessage({
      message,
      authorMember: message.author,
      timestamp,
      editMessageId,
      setIsEditing,
    });

    const handleMemberNavigate = useCallback(() => {
      if (message.author.id !== currentUser.id) {
        navigate(`conversations/${message.author.id}`);
      }
    }, [currentUser, message.author]);

    const isEditing = editMessageId === message.id;

    return (
      <div className="flex flex-col">
        {shouldAddDivider && (
          <div className="relative flex items-center my-2">
            <Separator className="flex-1 bg-zinc-700" />
            <button className="mx-3 text-xs bg-indigo-500 hover:bg-indigo-600 transition-colors rounded-xl cursor-pointer py-0.5 px-4 text-zinc-300 font-semibold">
              {formattedDate}
            </button>
            <Separator className="flex-1 bg-zinc-700" />
          </div>
        )}
        <ChatMessageMenu
          isCanEdit
          content={message.content}
          editAction={toggleEdit}
          pinnedAction={onPinnedMessage}
          deleteAction={handleOpenDeleteModal}
        >
          <div className="relative group flex items-center hover:bg-gray-mode-600 transition-colors p-4 w-full">
            <div className="group flex gap-x-2 items-start w-full">
              <div
                className="cursor-pointer hover:drop-shadow-md transition-all"
                onClick={handleMemberNavigate}
              >
                <UserAvatar
                  src={message.author.avatar}
                  fallbackName={message.author.username}
                />
              </div>
              <div className="flex flex-col w-full">
                <MessageHeader member={message.author} timestamp={timestamp} />
                {!isEditing && (
                  <ChannelMessage
                    isEdited={isUpdated}
                    content={message.content}
                  />
                )}

                {/* временно убираем статику */}
                {/* {isImage && message.fileUrl && !isEditing && (
                  <MessageImage
                    message={message}
                    url={message.fileUrl}
                    timestamp={timestamp}
                    authorMember={authorMember}
                  />
                )} */}

                {isEditing && (
                  <ChatMessageForm
                    isPending={isPending}
                    form={form}
                    previousContent={message.content}
                    onSubmit={onSubmit}
                  />
                )}
              </div>
            </div>
            <MessagePanel
              isCanEdit
              content={message.content}
              editAction={toggleEdit}
              pinnedAction={onPinnedMessage}
              deleteAction={handleOpenDeleteModal}
            />
          </div>
        </ChatMessageMenu>
      </div>
    );
  }
);
