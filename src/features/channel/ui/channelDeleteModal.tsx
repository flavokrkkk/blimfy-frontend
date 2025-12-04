import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { modalSelectors } from "@/entities/modal/model/store/modalSlice";
import { IServerDto } from "@/entities/server/types/types";
import { IChannel } from "@/entities/channel/types/types";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { useDeleteChannel } from "../hooks/useDeleteChannel";
import { Loader2 } from "lucide-react";

export const ChannelDeleteModal = () => {
  const isOpen = useAppSelector(modalSelectors.isOpen);
  const type = useAppSelector(modalSelectors.selectType);
  const selectData = useAppSelector(modalSelectors.data) as {
    server: IServerDto;
    channel: IChannel;
  };

  const { deleteChannel, isPending } = useDeleteChannel({
    channelId: selectData.channel.id,
    serverId: selectData.server.id,
  });

  const { toggleModal } = useActions();

  const isModalOpen = isOpen && type === "deleteChannel";

  const handleClose = () => toggleModal(false);

  const handleDeleteChannel = () => {
    if (selectData?.server?.id && selectData?.channel?.id) {
      deleteChannel({
        channelId: selectData.channel.id,
      });
    }
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-zinc-900 border border-zinc-700 rounded-lg py-8 overflow-hidden">
        <div className="flex flex-col items-center px-6 space-y-1 mb-8">
          <DialogTitle className="text-2xl font-bold text-center text-zinc-300">
            Удалить канал
          </DialogTitle>
          <div className="mb-4 text-zinc-300 text-center font-semibold text-[13px]">
            Вы уверены, что хотите удалить{" "}
            <span className="font-semibold text-indigo-400">
              {selectData.channel.name}
            </span>
            ?
            <br />
            Это действие нельзя отменить.
          </div>
        </div>

        <DialogFooter className="px-6  gap-3">
          <Button
            variant="destructive"
            onClick={handleDeleteChannel}
            disabled={isPending}
            className="flex-1 bg-rose-600 hover:bg-rose-700"
          >
            {isPending ? (
              <Loader2 className="text-rose-800 animate-spin" />
            ) : (
              "Удалить канал"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
