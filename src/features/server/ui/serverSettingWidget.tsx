import { IMember, IServerDto } from "@/entities/server/types/types";
import { ICurrentUser } from "@/entities/user/types";
import { widgetSelectors } from "@/entities/widget/model/store/widgetSlice";
import { SettingLayout } from "@/features/layout/ui/settingLayout";
import { cn } from "@/shared";
import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { useSettingActiveTab } from "@/shared/hooks/useSettingActiveTab";
import { EModalVariables } from "@/shared/libs/utils/modalVariables";
import { serverSettingNavigate } from "@/shared/libs/utils/serverSettings";
import { Label } from "@/shared/ui/label";
import { ScrollArea } from "@/shared/ui/scrollArea";
import { Separator } from "@/shared/ui/separator";
import { Trash2 } from "lucide-react";

export const ServerSettingWidget = () => {
  const { server, members, currentUser } = useAppSelector(
    widgetSelectors.data
  ) as {
    server: IServerDto;
    members: Array<IMember>;
    currentUser: ICurrentUser;
  };

  const { settingTabs, handleActiveChapter, ActiveSubChapter } =
    useSettingActiveTab(serverSettingNavigate);

  const { toggleWidget, setOpen } = useActions();

  const handleCloseWidget = () => toggleWidget(false);

  const handleOpenDeleteServerModal = () =>
    setOpen({
      type: EModalVariables.DELETE_SERVER,
      data: { server },
      isOpen: true,
    });

  return (
    <SettingLayout
      activeSubChapter={
        <>
          {ActiveSubChapter && (
            <div className="mt-9 p-4 px-10">
              <ActiveSubChapter
                server={server}
                members={members}
                currentUser={currentUser}
              />
            </div>
          )}
        </>
      }
      handleCloseWidget={handleCloseWidget}
    >
      <ScrollArea>
        <section className="w-[240px] space-y-3">
          <div className="flex justify-between items-center pl-2">
            <h2 className="text-sm font-bold text-white">{server.name}</h2>
          </div>
          <div className="space-y-2 pr-4">
            {settingTabs.map((setting) => (
              <section key={setting.id}>
                <div className="space-y-1">
                  {setting.chapter && (
                    <Label className="text-xs uppercase font-semibold text-zinc-400 px-2">
                      {setting.chapter}
                    </Label>
                  )}
                  {setting.subChapter.map((chapter) => (
                    <button
                      key={chapter.id}
                      className={cn(
                        "group px-2 py-2 rounded-lg flex disabled:cursor-pointer items-center gap-x-2 w-full hover:bg-zinc-700/50 transition",
                        chapter.isActive && "bg-zinc-700"
                      )}
                      value={`${setting.id}|${chapter.id}`}
                      onClick={handleActiveChapter}
                    >
                      <p
                        className={cn(
                          "line-clamp-1 font-medium text-sm text-zinc-400 group-hover:text-zinc-300 transition-all",
                          chapter.isActive &&
                            "text-zinc-200 group-hover:text-white"
                        )}
                      >
                        {chapter.title}
                      </p>
                    </button>
                  ))}
                </div>

                <Separator className="bg-zinc-700 rounded-md my-3" />
              </section>
            ))}
            <button
              className={
                "group px-2 py-2 rounded-lg flex justify-between disabled:cursor-pointer items-center gap-x-2 w-full hover:bg-zinc-700/50 transition"
              }
              onClick={handleOpenDeleteServerModal}
            >
              <p
                className={cn(
                  "line-clamp-1 font-medium text-sm text-zinc-400 group-hover:text-zinc-300 transition-all"
                )}
              >
                Удалить сервер
              </p>
              <span>
                <Trash2 className="w-4 h-4 text-rose-500" />
              </span>
            </button>
          </div>
        </section>
      </ScrollArea>
    </SettingLayout>
  );
};
