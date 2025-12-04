import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { modalSelectors } from "@/entities/modal/model/store/modalSlice";
import { IServerDto } from "@/entities/server/types/types";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { useLeaveServer } from "../hooks/useLeaveServer";
import { Loader2 } from "lucide-react";

export const ServerLeaveModal = () => {
  const isOpen = useAppSelector(modalSelectors.isOpen);
  const type = useAppSelector(modalSelectors.selectType);
  const selectServers = useAppSelector(modalSelectors.data) as {
    server: IServerDto;
  };

  const { mutate, isPending } = useLeaveServer({
    serverId: selectServers.server.id,
  });

  const { toggleModal } = useActions();

  const isModalOpen = isOpen && type === "leaveServer";

  const handleClose = () => toggleModal(false);

  const handleLeaveServer = () => {
    if (selectServers.server.id) {
      mutate({ serverId: selectServers?.server?.id });
    }
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-zinc-900 border border-zinc-700 rounded-lg py-8 overflow-hidden">
        <div className="flex flex-col items-center px-6 space-y-1 mb-8">
          <DialogTitle className="text-2xl font-bold text-center text-zinc-300">
            Покинуть сервер
          </DialogTitle>
          <div className="mb-4 text-zinc-300 text-center font-semibold text-[13px]">
            Вы уверены, что хотите покинуть{" "}
            <span className="font-semibold text-indigo-400">
              {selectServers.server.name}
            </span>
            ?
            <br />
            Это действие нельзя отменить.
          </div>
        </div>

        <DialogFooter className="px-6  gap-3">
          <Button
            variant="destructive"
            onClick={handleLeaveServer}
            disabled={isPending}
            className="flex-1 bg-rose-600 hover:bg-rose-700"
          >
            {isPending ? (
              <Loader2 className="text-rose-800 animate-spin" />
            ) : (
              "Покинуть сервер"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
