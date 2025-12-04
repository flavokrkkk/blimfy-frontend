import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { modalSelectors } from "@/entities/modal/model/store/modalSlice";
import { IServerDto } from "@/entities/server/types/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { useDeleteServer } from "../hooks/useDeleteServer";
import { ChangeEvent, useCallback, useState } from "react";
import { Label } from "@/shared/ui/label";
import { Input } from "@/shared/ui/input";
import { cn } from "@/shared";
import { Loader2 } from "lucide-react";

export const ServerDeleteModal = () => {
  const [deleteValue, setDeleteValue] = useState("");
  const [isCorrectly, setCorrectly] = useState(true);

  const isOpen = useAppSelector(modalSelectors.isOpen);
  const type = useAppSelector(modalSelectors.selectType);
  const selectServers = useAppSelector(modalSelectors.data) as {
    server: IServerDto;
  };

  const { deleteServer, isPending } = useDeleteServer({
    serverId: selectServers.server.id,
  });

  const { toggleModal } = useActions();

  const isModalOpen = isOpen && type === "deleteServer";

  const handleClose = () => toggleModal(false);

  const handleDeleteServer = useCallback(() => {
    if (selectServers?.server && selectServers.server.name === deleteValue) {
      deleteServer({ serverId: selectServers?.server.id });
    }

    if (selectServers.server.name !== deleteValue) {
      setCorrectly(false);
    }
  }, [deleteServer, selectServers, deleteValue]);

  const handleChangeValue = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setDeleteValue(event.target.value);
    },
    []
  );

  return (
    <Dialog open={isModalOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-zinc-900 border border-zinc-700 rounded-lg py-8 overflow-hidden">
        <div className="flex flex-col items-center px-6 space-y-1 mb-3">
          <DialogTitle className="text-2xl font-bold text-center text-zinc-300">
            Удалить сервер
          </DialogTitle>
          <div className="mb-4 text-zinc-300 text-center font-semibold text-[13px]">
            Вы уверены, что хотите удалить{" "}
            <span className="font-semibold text-indigo-400">
              {selectServers?.server?.name}
            </span>
            ?
            <br />
            Это действие нельзя отменить.
          </div>
        </div>

        <DialogDescription className="px-6 text-center text-zinc-300" asChild>
          <div className="mb-4 text-start space-y-1">
            <Label className="uppercase text-xs font-bold text-zinc-500 dark:text-zinc-300/50">
              Введите название
            </Label>
            <Input
              disabled={isPending}
              className={cn(
                "rounded-lg bg-gray-mode-500 shadow-lg border border-zinc-700/30 text-zinc-300 w-full",
                !isCorrectly && "border-rose-600"
              )}
              placeholder={`Введите "${selectServers?.server?.name}"`}
              onChange={handleChangeValue}
            />
          </div>
        </DialogDescription>

        <DialogFooter className="px-6 gap-3">
          <Button
            variant="destructive"
            onClick={handleDeleteServer}
            disabled={isPending}
            className="flex-1 bg-rose-600 hover:bg-rose-700"
          >
            {isPending ? (
              <Loader2 className="text-rose-800 animate-spin" />
            ) : (
              "Удалить сервер"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
