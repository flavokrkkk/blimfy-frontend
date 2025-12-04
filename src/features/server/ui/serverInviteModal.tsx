import { modalSelectors } from "@/entities/modal/model/store/modalSlice";
import { IServerDto } from "@/entities/server/types/types";
import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { useCopied } from "@/shared/hooks/useCopied";
import { useOrigin } from "@/shared/hooks/useOrigin";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Check, Copy, Hash, RefreshCw } from "lucide-react";
import { useMemo } from "react";
import { useGetInvite } from "../hooks/useInviteLink";
import { ScrollArea } from "@/shared/ui/scrollArea";
import { mockFriends } from "@/shared/libs/utils/mockFriends";
import { FriendListItem } from "@/features/friend/ui/friendListCard";

export const ServerInviteModal = () => {
  const isOpen = useAppSelector(modalSelectors.isOpen);
  const type = useAppSelector(modalSelectors.selectType);

  const { server: selectServer } = useAppSelector(
    modalSelectors.data
  ) as unknown as { server: IServerDto };

  const { toggleModal } = useActions();

  const { inviteId, isPending, updateInviteLink } = useGetInvite({
    serverId: selectServer.id,
  });

  const { origin } = useOrigin();
  const { handleCopyClick, isCopied, isPending: isLoading } = useCopied();

  const inviteUrl = useMemo(
    () => `${origin}/channels/invite/${inviteId}/${selectServer.id}`,
    [origin, inviteId, selectServer]
  );

  const isModalOpen = isOpen && type === "invite";

  const handleUpdateInviteCode = () => updateInviteLink();

  const handleClose = () => toggleModal(false);

  const handleCopyInvite = () => handleCopyClick(inviteUrl);

  return (
    <Dialog open={isModalOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-zinc-900 text-white border border-zinc-800 rounded-xl shadow-2xl mx-auto overflow-hidden px-6">
        <DialogHeader className="pt-4 flex justify-center w-full items-center">
          <DialogTitle className="text-2xl font-bold text-zinc-300">
            Пригласить друзей в {selectServer.name}
          </DialogTitle>
          <div className="flex text-zinc-400 items-center space-x-2">
            <Hash className="w-5 h-5" />
            <span>🔉 - Announcement</span>
          </div>
        </DialogHeader>
        <ScrollArea className="h-[245px]">
          <div className="space-y-1 px-2.5">
            {mockFriends.map((friend) => (
              <FriendListItem key={friend.id} friend={friend} mode="invite" />
            ))}
          </div>
        </ScrollArea>
        <div className="pb-6 px-3.5">
          <Label className="uppercase text-xs font-bold text-zinc-500 dark:text-zinc-300/50">
            Или отправьте ссылку-приглашение
          </Label>
          <div className="flex items-center mt-2 gap-x-2">
            <Input
              disabled={isPending || isLoading}
              value={inviteUrl}
              onChange={() => {}}
              className="bg-zinc-300/50 border-0 focus-visible:ring-0 text-black focus-visible:ring-offset-0"
            />
            <Button
              variant={"indigo"}
              disabled={isPending || isLoading}
              value={inviteUrl}
              size={"icon"}
              onClick={handleCopyInvite}
            >
              {isCopied ? (
                <Check className="w-4 h-4" />
              ) : (
                <span>
                  <Copy className="w-4 h-4" />
                </span>
              )}
            </Button>
          </div>
          <p className="text-xs text-zinc-500 mt-4 mb-0.5">
            Ваша ссылка-приглашение перестанет действовать через 7 дней.
          </p>
          <button
            disabled={isPending || isLoading}
            className="text-xs text-blue-600 flex items-center space-x-2"
            onClick={handleUpdateInviteCode}
          >
            <span>Изменить ссылку-приглашение</span>
            <RefreshCw className="w-4 h-4 ml-2" />
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
