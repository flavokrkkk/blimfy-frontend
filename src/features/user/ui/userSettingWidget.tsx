import { ICurrentUser } from "@/entities/user/types";
import { widgetSelectors } from "@/entities/widget/model/store/widgetSlice";
import { SettingLayout } from "@/features/layout/ui/settingLayout";
import { cn } from "@/shared";
import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { useSettingActiveTab } from "@/shared/hooks/useSettingActiveTab";
import { userSettingNavigate } from "@/shared/libs/utils/userSetting";
import { Label } from "@/shared/ui/label";
import { ScrollArea } from "@/shared/ui/scrollArea";
import { Separator } from "@/shared/ui/separator";
import { LogOut, SearchIcon } from "lucide-react";

export const UserSettingWidget = () => {
  const { currentUser } = useAppSelector(widgetSelectors.data) as {
    currentUser: ICurrentUser;
  };

  const { settingTabs, handleActiveChapter, ActiveSubChapter } =
    useSettingActiveTab(userSettingNavigate);

  const { toggleWidget } = useActions();

  const handleCloseWidget = () => toggleWidget(false);

  const handleLogout = () => {
    // setOpen({
    //   type: EModalVariables.DELETE_CHANNEL,
    //   data: { server, channel },
    //   isOpen: true,
    // });
  };

  return (
    <SettingLayout
      activeSubChapter={
        <>
          {ActiveSubChapter && (
            <div className="mt-9 p-4 px-10">
              <ActiveSubChapter currentUser={currentUser} />
            </div>
          )}
        </>
      }
      handleCloseWidget={handleCloseWidget}
    >
      <ScrollArea>
        <section className="w-[240px] space-y-3">
          <div className="flex justify-between items-center pr-4">
            <button className="group px-2 w-full py-2 rounded-lg flex items-center bg-gray-mode-400/60 border border-zinc-800 gap-x-2 hover:bg-z/10 bg-zinc-gray transition-all">
              <SearchIcon className="w-4 h-4 text-zinc-400" />
              <p className="font-medium text-xs text-zinc-400 group-hover:text-zinc-300 transition-all">
                Поиск
              </p>
            </button>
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
                        chapter.isActive && "bg-gray-mode-600"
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
              onClick={handleLogout}
            >
              <p
                className={cn(
                  "line-clamp-1 font-medium text-sm text-zinc-400 group-hover:text-zinc-300 transition-all"
                )}
              >
                Выйти
              </p>
              <span>
                <LogOut className="w-4 h-4 text-rose-500" />
              </span>
            </button>
          </div>
        </section>
      </ScrollArea>
    </SettingLayout>
  );
};
