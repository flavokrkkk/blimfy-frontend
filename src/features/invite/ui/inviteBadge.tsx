import { IInviteDto } from "@/entities/invite/types/types";
import { FC } from "react";
import { useDeleteInvite } from "../hooks/useDeleteInvite";
import { IMember } from "@/entities/server/types/types";
import { UserAvatar } from "@/features/user/ui/userAvatar";
import { X } from "lucide-react";

interface IInviteBadge {
  invite: IInviteDto;
  serverId: string;
  handleGetAuthor: (authorMemberId: string) => IMember | undefined;
}
const InviteBadge: FC<IInviteBadge> = ({
  invite,
  serverId,
  handleGetAuthor,
}) => {
  const { mutate: deleteInvite } = useDeleteInvite({
    inviteId: invite.id ?? "",
    serverId,
  });

  const author = handleGetAuthor(invite.authorMemberId);

  const handleDeleteInvite = () => deleteInvite();

  if (!author) return null;

  return (
    <div
      key={invite.id}
      className="grid grid-cols-[2fr_2fr_1fr] p-3 relative border-b border-zinc-700 cursor-pointer hover:border hover:border-zinc-700 hover:p-[11.7px] hover:rounded-lg hover:bg-zinc-800 transition-colors duration-200 items-center group"
    >
      <div className="flex items-center space-x-2">
        <UserAvatar
          src={"#"}
          fallbackName={author?.nick || author?.user.username}
        />
        <div>
          <span className="text-white text-sm">
            {author?.nick || author?.user.username}
          </span>
          <div className="text-gray-500 text-xs">#4 - announcement</div>
        </div>
      </div>
      <div className="text-white text-sm font-mono">{invite.id}</div>
      <div className="group-hover:flex justify-end hidden absolute -top-3 -right-3">
        <button
          className="text-red-500 hover:text-red-400 bg-red-300 border p-0.5 rounded-full transition-colors duration-200"
          onClick={handleDeleteInvite}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default InviteBadge;
