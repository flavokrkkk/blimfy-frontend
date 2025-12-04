import { Separator } from "@/shared/ui/separator";
import { ServerAddAction } from "./serverAddAction";
import { ScrollArea } from "@/shared/ui/scrollArea";
import { useQueryCacheData } from "@/shared/hooks/useQueryCacheData";
import { ICurrentUser } from "@/entities/user/types";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { UserControl } from "@/features/user/ui/userControl";
import { IServerDto } from "@/entities/server/types/types";
import { ServerBadge } from "./serverBadge";
import { ServerToAction } from "./serverToAction";

export const ServerCommonBar = () => {
  const currentUser = useQueryCacheData<ICurrentUser>([
    ECachedKeys.CURRENT_USER,
  ]);

  const servers = useQueryCacheData<Array<IServerDto>>([
    ECachedKeys.ALL_SERVERS,
  ]);
  return (
    <div className="space-y-3 flex flex-col items-center h-full text-primary w-full bg-gray-mode-400 py-3">
      <ServerToAction />
      <Separator className="h-[2px] bg-zinc-800 rounded-md w-10 mx-auto" />
      <ScrollArea className="flex-1 w-full">
        {!!servers?.length &&
          servers.map(({ id, name, icon }) => (
            <div key={id} className="mb-4">
              <ServerBadge id={id} name={name} imageUrl={icon} />
            </div>
          ))}
        <ServerAddAction />
      </ScrollArea>

      {currentUser && <UserControl currentUser={currentUser} />}
    </div>
  );
};
