import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { Loader2 } from "lucide-react";
import { modalSelectors } from "@/entities/modal/model/store/modalSlice";
import { useChannelDeleteMessage } from "@/features/channel/hooks/useChannelDeleteMessage";
import { IChannelMessage } from "@/entities/channel/types/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { UserAvatar } from "@/features/user/ui/userAvatar";
import { MessageHeader } from "@/features/channel/ui/channelMessageHeader";
import { ICurrentUser } from "@/entities/user/types";

export const ChatDeleteMessageModal = () => {
  const isOpen = useAppSelector(modalSelectors.isOpen);
  const type = useAppSelector(modalSelectors.selectType);
  const selectData = useAppSelector(modalSelectors.data) as {
    message: IChannelMessage;
    authorMember: ICurrentUser;
    timestamp: string;
  };

  const { mutate: deleteMessage, isPending } = useChannelDeleteMessage({
    messageId: selectData.message.id,
    channelId: selectData.message.channelId,
  });

  const { toggleModal } = useActions();

  const isModalOpen = isOpen && type === "deleteMessage";

  const handleClose = () => toggleModal(false);

  const handleDeleteMessage = () => {
    deleteMessage({
      messageId: selectData.message.id,
    });
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-zinc-900 border border-zinc-700 rounded-lg py-8 overflow-hidden">
        <div className="flex flex-col items-center px-6 space-y-1 mb-3">
          <DialogTitle className="text-2xl font-bold text-center text-zinc-300">
            Удалить сообщение
          </DialogTitle>
          <div className="mb-4 text-zinc-300 text-center font-semibold text-[13px]">
            Вы действительно хотите удалить это сообщение?
          </div>
        </div>

        <DialogDescription asChild className="mx-6 mb-3">
          <div className="bg-zinc-800 rounded-md p-3">
            <div className="group flex gap-x-2 items-start w-full">
              <div className="cursor-pointer hover:drop-shadow-md transition-all">
                <UserAvatar
                  src={selectData.authorMember.avatar}
                  fallbackName={selectData.authorMember.username}
                />
              </div>
              <div className="flex flex-col w-full">
                <MessageHeader
                  member={selectData.authorMember}
                  timestamp={selectData.timestamp}
                />
                <p className={"text-sm text-zinc-300"}>
                  {selectData.message.content}
                </p>
                {/* временно отказываемся от статики */}
                {/* {selectData.message.fileUrl && (
                  <MessageImage
                    content={selectData.message.content}
                    url={selectData.message.fileUrl}
                  />
                )} */}
              </div>
            </div>
          </div>
        </DialogDescription>

        <DialogFooter className="px-6 gap-3">
          <Button
            variant="destructive"
            onClick={handleDeleteMessage}
            disabled={isPending}
            className="flex-1 bg-rose-600 hover:bg-rose-700"
          >
            {isPending ? (
              <Loader2 className="text-rose-800 animate-spin" />
            ) : (
              "Удалить сообщение"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
