import { IMember, IServerDto } from "@/entities/server/types/types";
import { ICurrentUser } from "@/entities/user/types";
import { DataTableDemo } from "@/features/members/ui/memberDataTable";
import { FC } from "react";

interface IServerSettingMembers {
  server: IServerDto;
  members?: Array<IMember>;
  currentUser: ICurrentUser;
}
export const ServerSettingMembers: FC<IServerSettingMembers> = ({
  server,
  members,
  currentUser,
}) => {
  if (!members) return;
  return (
    <div className="space-y-4">
      <h1 className="text-lg pl-1 font-bold text-zinc-300">
        Участники сервера
      </h1>
      <DataTableDemo
        members={members}
        server={server}
        currentUser={currentUser}
      />
    </div>
  );
};
